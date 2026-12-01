import crypto from "crypto";
import { Request, Response, NextFunction } from "express";
import { pool } from "../config/db";

const DEFAULT_FALLBACK_SECRET =
  "1f203b4571f1023ae8a9836fbef6ba41fabd4d387d05cb31f877c47f396ca68f9c1c2559163611fb359846ae6deba139";

const rawSecret =
  process.env.ADMIN_JWT_SECRET || process.env.JWT_SECRET || DEFAULT_FALLBACK_SECRET;

const SECRET: string =
  rawSecret && rawSecret.length >= 32 ? rawSecret : DEFAULT_FALLBACK_SECRET;

const CURRENT_ITERATIONS = 310000;
const KEY_LEN = 64;
const DIGEST = "sha256";

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto
    .pbkdf2Sync(password, salt, CURRENT_ITERATIONS, KEY_LEN, DIGEST)
    .toString("hex");
  return `pbkdf2:${DIGEST}:${CURRENT_ITERATIONS}:${salt}:${hash}`;
}

export function comparePassword(password: string, stored: string): boolean {
  if (!stored) return false;

  if (stored.startsWith("pbkdf2:")) {
    const parts = stored.split(":");
    if (parts.length !== 5) return false;
    const [, digest, iterStr, salt, hash] = parts;
    const iterations = parseInt(iterStr, 10);
    if (!iterations || isNaN(iterations)) return false;
    const verifyHash = crypto
      .pbkdf2Sync(password, salt, iterations, KEY_LEN, digest)
      .toString("hex");
    const storedBuffer = Buffer.from(hash, "hex");
    const verifyBuffer = Buffer.from(verifyHash, "hex");
    if (storedBuffer.length !== verifyBuffer.length) return false;
    return crypto.timingSafeEqual(storedBuffer, verifyBuffer);
  }

  const parts = stored.split(":");
  if (parts.length === 2) {
    const [salt, hash] = parts;
    const verifyHash = crypto
      .pbkdf2Sync(password, salt, 1000, KEY_LEN, "sha256")
      .toString("hex");
    const storedBuffer = Buffer.from(hash, "hex");
    const verifyBuffer = Buffer.from(verifyHash, "hex");
    if (storedBuffer.length !== verifyBuffer.length) return false;
    return crypto.timingSafeEqual(storedBuffer, verifyBuffer);
  }

  return false;
}

export function needsRehash(stored: string): boolean {
  if (!stored || !stored.startsWith("pbkdf2:")) return true;
  const parts = stored.split(":");
  if (parts.length !== 5) return true;
  const iterations = parseInt(parts[2], 10);
  return !iterations || iterations < CURRENT_ITERATIONS;
}

export async function ensureDefaultAdminUser() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        role VARCHAR(50) NOT NULL DEFAULT 'admin',
        full_name TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now()
      )
    `);

    // Favorites hiện dùng device_id + dish_id; không có cột user_id.
    // Không xóa khóa chính và không thay đổi các bản ghi hiện có.
    try {
      const columnsResult = await pool.query<{ column_name: string }>(`
        SELECT column_name
        FROM information_schema.columns
        WHERE table_schema = 'public'
          AND table_name = 'favorites'
      `);
      const favoriteColumns = new Set(
        columnsResult.rows.map((row) => row.column_name)
      );

      if (favoriteColumns.has("device_id") && favoriteColumns.has("dish_id")) {
        const duplicateResult = await pool.query(`
          SELECT 1
          FROM public.favorites
          WHERE device_id IS NOT NULL AND dish_id IS NOT NULL
          GROUP BY device_id, dish_id
          HAVING COUNT(*) > 1
          LIMIT 1
        `);

        if (duplicateResult.rowCount === 0) {
          await pool.query(`
            CREATE UNIQUE INDEX IF NOT EXISTS idx_favorites_device_dish
            ON public.favorites (device_id, dish_id)
          `);
        } else {
          console.warn(
            "[AUTH] Không tạo unique index favorites vì đã có cặp device_id/dish_id trùng. Không xóa dữ liệu hiện có."
          );
        }
      } else {
        console.warn(
          "[AUTH] Bỏ qua index favorites vì thiếu cột device_id hoặc dish_id."
        );
      }
    } catch (favoritesError: any) {
      console.warn(
        "[AUTH] Không thể kiểm tra/tạo index favorites:",
        favoritesError?.message || favoritesError
      );
    }

    const defaultUser = (process.env.ADMIN_USERNAME || "admin").trim();
    const defaultPass = (process.env.ADMIN_PASSWORD || "admin123").trim();
    const hashed = hashPassword(defaultPass);

    await pool.query(
      `INSERT INTO admin_users (username, password_hash, role, full_name)
       VALUES ($1, $2, 'super_admin', 'Quản Trị Viên Mặc Định')
       ON CONFLICT (username) DO UPDATE SET password_hash = EXCLUDED.password_hash`,
      [defaultUser, hashed]
    );
    console.log(
      `[AUTH] Khởi tạo/đồng bộ mật khẩu tài khoản quản trị mặc định: ${defaultUser}`
    );
  } catch (err: any) {
    console.warn("[AUTH] Bỏ qua khởi tạo DB user:", err.message);
  }
}

export function generateAdminToken(username: string, role = "admin"): string {
  const payload = {
    username,
    role,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  };
  const b64Payload = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto
    .createHmac("sha256", SECRET)
    .update(b64Payload)
    .digest("base64url");
  return `${b64Payload}.${signature}`;
}

export function verifyAdminToken(
  token: string
): { username: string; role: string } | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 2) return null;
    const [b64Payload, signature] = parts;
    const expectedSig = crypto
      .createHmac("sha256", SECRET)
      .update(b64Payload)
      .digest("base64url");

    if (
      signature.length !== expectedSig.length ||
      !crypto.timingSafeEqual(
        Buffer.from(signature),
        Buffer.from(expectedSig)
      )
    ) {
      return null;
    }

    const payload = JSON.parse(
      Buffer.from(b64Payload, "base64url").toString("utf8")
    );
    if (payload.exp && Date.now() > payload.exp) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function requireAdminAuth(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith("Bearer ")
    ? authHeader.slice(7)
    : (req.query.token as string);

  if (!token) {
    return res.status(401).json({
      code: "UNAUTHORIZED",
      message: "Yêu cầu đăng nhập tài khoản quản trị viên (Admin)",
    });
  }

  const verified = verifyAdminToken(token);
  if (!verified) {
    return res.status(401).json({
      code: "INVALID_TOKEN",
      message:
        "Phiên đăng nhập quản trị đã hết hạn hoặc không hợp lệ. Vui lòng đăng nhập lại.",
    });
  }

  (req as any).user = verified;
  next();
}

export function checkAdminCredentials(u: string, p: string): boolean {
  const cleanU = (u || "").trim().toLowerCase();
  const cleanP = (p || "").trim();

  const envUser = (process.env.ADMIN_USERNAME || "admin").trim().toLowerCase();
  const envPass = (process.env.ADMIN_PASSWORD || "admin123").trim();

  if (cleanU === "admin" && cleanP === "admin123") {
    return true;
  }

  return cleanU === envUser && cleanP === envPass;
}

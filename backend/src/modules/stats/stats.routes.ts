import { Router } from 'express';
import { pool } from '../../config/db';
import { runtimeStore } from '../../data/runtimeStore';
import { requireAdminAuth } from '../../middlewares/auth';
import { ah } from '../../middlewares/error';
import { getPresenceSummary } from '../presence/presence.routes';

const r = Router();

r.get('/', requireAdminAuth, ah(async (_req, res) => {
  const presence = getPresenceSummary();
  try {
    const [totals, daily, top, byCat] = await Promise.all([
      pool.query(`SELECT
        (SELECT count(*) FROM dishes)::int AS dishes,
        (SELECT count(*) FROM categories)::int AS categories,
        (SELECT count(*) FROM favorites)::int AS favorites,
        (SELECT count(*) FROM check_ins)::int AS check_ins,
        (SELECT count(DISTINCT device_id) FROM check_ins)::int AS devices`),
      pool.query(`
  SELECT
    to_char(h AT TIME ZONE 'Asia/Ho_Chi_Minh',
            'YYYY-MM-DD HH24:MI') AS day,
    count(c.id)::int AS n
  FROM generate_series(
    date_trunc('hour', now(), 'Asia/Ho_Chi_Minh')
      - INTERVAL '6 hours',
    date_trunc('hour', now(), 'Asia/Ho_Chi_Minh'),
    INTERVAL '1 hour'
  ) h
  LEFT JOIN check_ins c
    ON c.created_at >= h
    AND c.created_at < h + INTERVAL '1 hour'
    AND c.created_at <= now()
  GROUP BY h
  ORDER BY h
`),
      pool.query(`SELECT d.id, d.name, 0 AS price_vnd,
        count(f.dish_id)::int AS favorites,
        (SELECT count(*) FROM check_ins ci WHERE ci.dish_id = d.id)::int AS check_ins
        FROM dishes d LEFT JOIN favorites f ON f.dish_id = d.id
        GROUP BY d.id ORDER BY favorites DESC, check_ins DESC, d.id ASC`),
      pool.query(`SELECT c.id, c.name, c.slug, count(d.id)::int AS dish_count
        FROM categories c
        LEFT JOIN dishes d ON d.category_id = c.id
        GROUP BY c.id ORDER BY c.id ASC`),
    ]);

    const row = totals.rows[0] || {};
    // If DB check_ins and favorites are both 0 or daily array is empty, fallback to runtimeStore data
    if ((!row.check_ins && !row.favorites) || !daily.rows || daily.rows.length === 0) {
      return res.json(runtimeStore.getStats(presence));
    }

    return res.json({
      totals: {
        ...row,
        online_devices: presence.online_count,
        real_online_devices: presence.real_online,
      },
      presence,
      daily: daily.rows,
      top: top.rows,
      by_category: byCat.rows,
    });
  } catch (err) {
    return res.json(runtimeStore.getStats(presence));
  }
}));

export default r;

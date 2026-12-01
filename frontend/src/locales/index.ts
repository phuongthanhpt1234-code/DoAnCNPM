export type SupportedLang = 'vi' | 'en' | 'zh' | 'ko' | 'ja' | 'ru';

export interface LocalizedDishText {
  name: string;
  tag: string;
  story: string;
}

export interface DishItem {
  id: string;
  shopVi: string;
  categoryKey: 'specialty' | 'noodle' | 'vegan' | 'snack' | 'drink';
  hours: string;
  isCalm: boolean;
  image: string;
  lat: number;
  lng: number;
  translations: Record<SupportedLang, LocalizedDishText>;
}

export const ALL_DISHES_DATA: DishItem[] = [
  {
    id: '1', shopVi: 'Cơm Gà Bà Buội', categoryKey: 'specialty', hours: '10:30 - 20:00', isCalm: false,
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=800&auto=format&fit=crop', lat: 15.8782, lng: 108.3265,
    translations: {
      vi: { name: 'Cơm Gà Phố Cổ Hội An', tag: 'Gạo thơm nấu nước luộc gà & nghệ tươi', story: 'Hạt gạo Gò Nổi được rang sơ với tỏi rồi nấu chín bằng nước luộc gà thả vườn và nghệ tươi. Thịt gà da giòn vàng ươm xé phay trộn cùng hành tây, đu đủ chua và rau răm Trà Quế.' },
      en: { name: 'Hoi An Heritage Chicken Rice', tag: 'Turmeric Broth-Cooked Rice & Herbs', story: 'Aged local rice is toasted with garlic and simmered in rich turmeric-infused chicken broth. Free-range chicken is hand-shredded and tossed with onions, pickled papaya, and Tra Que coriander.' },
      zh: { name: '会安古镇特色鸡饭', tag: '姜黄鸡汤焖饭配茶桂香草', story: '精选当地陈米与蒜蓉微炒后，用散养鸡汤和鲜姜黄慢火焖熟。金黄脆皮鸡肉手撕后，搭配洋葱丝、酸木瓜和茶桂村香草拌匀，香气四溢。' },
      ko: { name: '호이안 전통 치킨라이스', tag: '강황 닭육수 밥과 짜꾸에 허브', story: '마늘과 함께 볶은 쌀을 진한 강황 닭육수로 지어내어 고소함이 일품입니다. 방목한 닭고기를 결대로 찢어 양파, 파파야 피클, 짜꾸에 허브와 버무려 먹습니다.' },
      ja: { name: 'ホイアン伝統チキンライス', tag: 'ウコン鶏だしご飯とチャークエ香草', story: 'ニンニクと炒めた古米を、地鶏のスープと生ウコンでふっくら炊き上げます。手裂きした地鶏に玉ねぎ、青パパイヤの漬物、チャークエ村の香草を添えた逸品です。' },
      ru: { name: "Хойанский куриный рис «Ком Га Ба Буой»", tag: "Рис, приготовленный на курином бульоне с куркумой и местными травами", story: "Местный рис слегка обжаривают с чесноком, затем готовят на ароматном бульоне из домашней курицы с куркумой. Нежное мясо курицы подают с луком, маринованной папайей и свежей зеленью деревни Ча Куэ." },
    }
  },
  {
    id: '2', shopVi: 'Bánh Mì Phượng', categoryKey: 'specialty', hours: '06:30 - 21:30', isCalm: false,
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?q=80&w=800&auto=format&fit=crop', lat: 15.8780, lng: 108.3285,
    translations: {
      vi: { name: 'Bánh Mì Đặc Ruột Hội An', tag: 'Vỏ nướng lò than giòn rụm & Sốt gia truyền', story: 'Ổ bánh mì hai đầu nhọn nướng lò than giòn tan, bên trong kẹp pate gan béo mịn, thịt xá xíu, chả lụa, dưa góp và nước sốt gia truyền đậm đà.' },
      en: { name: 'Hoi An Crispy Baguette (Banh Mi)', tag: 'Charcoal-Baked Crust & Secret Sauce', story: 'Pointed-end baguette baked over charcoal for a crackling crust, filled with velvety liver pate, char siu pork, artisanal sausage, and secret house sauce.' },
      zh: { name: '会安炭烤法棍三明治', tag: '炭火酥脆外皮与秘制浓郁酱汁', story: '会安特色尖头法棍经炭火烘烤外酥里嫩，内夹绵密猪肝酱、蜜汁叉烧、越式扎肉、爽口酸菜，并淋上世代相传的秘制酱汁。' },
      ko: { name: '호이안 크리스피 반미', tag: '숯불 바게트와 비법 수제 소스', story: '양끝이 뾰족한 호이안식 바게트를 숯불에 구워 겉은 바삭하고 속은 촉촉합니다. 부드러운 파테, 차슈 돼지고기와 비법 소스가 어우러집니다.' },
      ja: { name: 'ホイアン炭火焼きバインミー', tag: 'パリッと香ばしい皮と秘伝ソース', story: '両端が尖った特徴的なバゲットを炭火でパリッと焼き上げ、濃厚なレバーパテ、チャーシュー、なます、秘伝ソースを贅沢に挟みました。' },
      ru: { name: "Хрустящий багет Хойана (бань ми «Фыонг»)", tag: "Хрустящая корочка из угольной печи и фирменный соус", story: "Знаменитый хойанский багет с хрустящей корочкой, нежным паштетом из печени, свининой чар сиу, вьетнамской колбасой, маринованными овощами и насыщенным фирменным соусом." },
    }
  },
  {
    id: '3', shopVi: 'Quán Giếng Bá Lễ', categoryKey: 'specialty', hours: '11:00 - 21:30', isCalm: true,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop', lat: 15.8765, lng: 108.3280,
    translations: {
      vi: { name: 'Bánh Xèo Tôm Đất Xứ Quảng', tag: 'Đổ khuôn gang nhỏ & Nước lèo tương đậu', story: 'Bánh xèo đổ trong chảo gang nhỏ tạo viền giòn rụm, nhân tôm đất sông Thu Bồn và giá đỗ, cuốn bánh tráng mỏng cùng rau sống chấm tương đậu phộng.' },
      en: { name: 'Quang-Style Crispy Rice Pancake', tag: 'Cast-Iron Crepe & Peanut Dipping Sauce', story: 'Poured into small cast-iron skillets for maximum crunch, filled with river shrimp and bean sprouts, wrapped in rice paper with warm peanut sauce.' },
      zh: { name: '广南风味鲜虾脆煎饼', tag: '小铸铁锅煎制配花生芝麻浓酱', story: '用传统小铸铁锅煎出金黄酥脆的饼边，内含秋盆河鲜虾与豆芽，食用时以薄米纸卷起新鲜生菜，蘸温热的花生芝麻酱享用。' },
      ko: { name: '꽝남식 바삭한 새우 반쎄오', tag: '무쇠 팬 조리와 따뜻한 땅콩 소스', story: '작은 무쇠 팬에 부쳐내어 가장자리가 바삭한 쌀 크레페입니다. 강새우와 숙주를 넣고 라이스페이퍼와 허브로 감싸 고소한 땅콩 소스에 찍어 먹습니다.' },
      ja: { name: 'クアンナム風パリパリお好み焼き', tag: '鉄鍋焼きクレープと濃厚ピーナッツだれ', story: '小さな鉄鍋でカリッと焼き上げたウコン風味の米粉クレープ。川エビともやしを包み、ライスペーパーと香草で巻いて温かいピーナッツだれで味わいます。' },
      ru: { name: "Хрустящий блинчик с речными креветками по-квангнамски", tag: "Блинчик на чугунной сковороде и арахисовый соус", story: "Тонкий рисовый блинчик жарят на небольшой чугунной сковороде до золотистой хрустящей корочки, добавляют речные креветки и проростки фасоли. Его заворачивают в рисовую бумагу со свежей зеленью и подают с тёплым арахисовым соусом." },
    }
  },
  {
    id: '4', shopVi: 'Bông Hồng Trắng', categoryKey: 'specialty', hours: '07:00 - 20:30', isCalm: true,
    image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?q=80&w=800&auto=format&fit=crop', lat: 15.8790, lng: 108.3250,
    translations: {
      vi: { name: 'Bánh Vạc Bông Hồng Trắng', tag: 'Bột gạo lọc 15 lần bằng nước giếng cổ', story: 'Lớp vỏ bánh làm từ gạo thơm lọc mười lăm lần bằng nước giếng Bá Lễ, vuốt mỏng như cánh hồng trắng ôm nhân tôm đất giã nhuyễn và hành phi.' },
      en: { name: 'White Rose Shrimp Dumplings', tag: '15-Times Filtered Ancient Well Rice Dough', story: 'Translucent rice dough filtered fifteen times with ancient well water, hand-pleated like white rose petals around spiced shrimp and crispy shallots.' },
      zh: { name: '会安白玫瑰鲜虾饺', tag: '古井水十五道过滤纯米薄皮', story: '采用巴礼古井水经过十五道过滤的纯米浆制成晶莹剔透的薄皮，手工捏成盛开的白玫瑰形状，包裹鲜虾肉馅，撒上金黄炸红葱酥。' },
      ko: { name: '화이트 로즈 새우 만두 (반박)', tag: '고대 우물물로 15번 정제한 쌀피', story: '발레 고대 우물물로 15번 걸러낸 투명한 쌀 반죽을 하얀 장미꽃잎 모양으로 빚어 양념한 새우 소를 넣고 튀긴 샬롯을 올린 요리입니다.' },
      ja: { name: 'ホワイトローズ（米粉の蒸し餃子）', tag: '古井戸水で15回濾した透明な米粉皮', story: 'バーレー古井戸の水で15回濾した米粉生地を白いバラの花びらのように手包みし、エビのすり身を詰めて蒸し上げた芸術的な一皿です。' },
      ru: { name: "Пельмени «Белая роза» с креветками", tag: "Тонкое рисовое тесто, многократно процеженное на воде из старинного колодца", story: "Прозрачное рисовое тесто готовят на воде из старинного колодца Ба Ле, многократно процеживая его. Тонкие лепестки напоминают белую розу и скрывают начинку из измельчённых речных креветок; сверху добавляют хрустящий жареный лук-шалот." },
    }
  },
  {
    id: '21', shopVi: 'Lò Bánh Gia Truyền Cẩm Phô', categoryKey: 'specialty', hours: '07:00 - 19:00', isCalm: true,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop', lat: 15.8786, lng: 108.3245,
    translations: {
      vi: { name: 'Bánh Tổ Cổ Truyền Xứ Quảng', tag: 'Gạo nếp hương & Đường bát thắng gừng', story: 'Món bánh tiến vua làm từ gạo nếp hương xay mịn quyện cùng đường bát Quảng Nam nấu gừng già, hấp trong rọ tre lót lá chuối rồi chiên xém cạnh dẻo thơm.' },
      en: { name: 'Royal Quang Sticky Rice Cake (Banh To)', tag: 'Heirloom Glutinous Rice & Ginger Cane Sugar', story: 'Traditional royal delicacy made from fragrant glutinous rice flour, raw cane sugar, and aged ginger, steamed in banana-leaf baskets and pan-seared crispy.' },
      zh: { name: '广南古法红糖姜汁年糕 (Bánh Tổ)', tag: '竹笼蕉叶蒸制糯米红糖老姜糕', story: '昔日进贡皇室的传统名点，选用香糯米粉与广南手工红糖块、老姜汁调合，垫蕉叶蒸熟后微煎至外脆内糯，姜香浓郁。' },
      ko: { name: '꽝남 전통 생강 흑당 찰떡 (반또)', tag: '바나나잎 대나무 바구니에 쪄낸 황실 찰떡', story: '향긋한 찹쌀가루에 전통 흑당과 숙성 생강즙을 넣어 바나나잎 바구니에 쪄낸 뒤, 겉을 노릇하고 바삭하게 구워 먹는 전통 별미입니다.' },
      ja: { name: 'クアンナム伝統・黒糖生姜もち（バイントー）', tag: 'バナナ葉籠で蒸し上げる宮廷献上餅', story: '香り高いもち米粉と伝統黒糖、生姜汁を合わせてバナナの葉を敷いた竹籠で蒸し上げ、表面を香ばしく焼いて味わう伝統菓子です。' },
      ru: { name: "Традиционный клейкий рисовый пирог Бань То из Куангнама", tag: "Ароматный клейкий рис, тростниковый сахар и имбирь", story: "Традиционное лакомство, которое когда-то преподносили императорскому двору. Его готовят из ароматной муки клейкого риса, тростникового сахара и зрелого имбиря, готовят на пару в бамбуковой корзине с банановыми листьями, а затем слегка обжаривают до золотистой корочки." },
    }
  },

  {
    id: '5', shopVi: 'Không Gian Xanh', categoryKey: 'noodle', hours: '09:00 - 21:00', isCalm: true,
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800&auto=format&fit=crop', lat: 15.87815, lng: 108.32655,
    translations: {
      vi: { name: 'Cao Lầu Cổ Truyền Hội An', tag: 'Sợi mì ngâm tro củi Cù Lao Chàm & Giếng Bá Lễ', story: 'Sợi mì Cao Lầu nhào từ gạo ngâm tro củi tràm Cù Lao Chàm và nước giếng Bá Lễ tạo độ dai giòn độc nhất, ăn kèm thịt xá xíu ngũ vị và tóp mỡ giòn.' },
      en: { name: 'Traditional Hoi An Cao Lau Noodles', tag: 'Cham Island Wood-Ash & Ba Le Well Noodles', story: 'Chewy golden noodles made from rice soaked in Cham Island wood-ash water and Ba Le well water, tossed with five-spice char siu pork and crispy squares.' },
      zh: { name: '会安传统高楼面 (Cao Lầu)', tag: '占婆岛木灰水与巴礼古井水手工面', story: '高楼面是会安的灵魂美食。面条必须用占婆岛相思木灰水与巴礼古井水揉制，口感筋道爽滑，配以五香叉烧肉、酥脆炸猪皮和茶桂香草。' },
      ko: { name: '호이안 전통 까오러우 (Cao Lầu)', tag: '참섬 나무재 물과 발레 우물물로 만든 면', story: '참섬의 나무재 물과 발레 우물물로 반죽해 쫄깃한 식감을 자랑하는 황금빛 면 요리입니다. 오향 차슈 돼지고기와 바삭한 크래커를 곁들입니다.' },
      ja: { name: 'ホイアン伝統カオラウ（伊勢うどん風麺）', tag: 'チャム島の灰汁と古井戸水で打つ黄金麺', story: 'チャム島の木灰汁とバーレー古井戸の水で練り上げた独特のコシを持つ太麺に、五香粉香るチャーシューと揚げせんべい、新鮮な香草を絡めて味わいます。' },
      ru: { name: "Традиционная лапша Каолау из Хойана", tag: "Рисовая лапша на воде с древесной золой острова Чам и из колодца Ба Ле", story: "Плотную золотистую лапшу Каолау готовят из риса, замоченного в воде с древесной золой острова Чам и воде из старинного колодца Ба Ле. Её подают со свининой чар сиу с пятью специями, хрустящими рисовыми крекерами и свежей зеленью." },
    }
  },
  {
    id: '6', shopVi: 'Mì Quảng Ông Hai', categoryKey: 'noodle', hours: '07:30 - 21:00', isCalm: true,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop', lat: 15.8777, lng: 108.3272,
    translations: {
      vi: { name: 'Mì Quảng Tôm Thịt Trứng', tag: 'Nước nhân cô đặc & Bánh tráng mè nướng', story: 'Sợi mì gạo thoa dầu phụng khử nén thơm lừng, chan lớp nước nhân tôm thịt rim đậm đà, ăn kèm đậu phộng rang và bánh tráng mè nướng giòn.' },
      en: { name: 'Quang-Style Turmeric Rice Noodles', tag: 'Concentrated Shrimp Broth & Sesame Cracker', story: 'Flat rice noodles brushed with aromatic peanut oil, ladled with rich simmered shrimp and pork gravy, topped with roasted peanuts and sesame crackers.' },
      zh: { name: '广南鲜虾猪肉姜黄宽面', tag: '浓郁虾肉卤汁配炭烤芝麻米饼', story: '手工宽米粉涂抹香浓花生油，浇上慢火熬制的鲜虾猪肉浓缩卤汁，搭配鹌鹑蛋、烤花生米和酥脆的炭烤黑芝麻米饼。' },
      ko: { name: '꽝남식 강황 쌀국수 (미꽝)', tag: '진한 새우 돼지고기 육수와 참깨 바삭전병', story: '땅콩기름을 발라 고소한 납작 쌀면 위에 진하게 졸인 새우와 돼지고기 육수를 자작하게 붓고, 구운 땅콩과 참깨 라이스크래커를 부숴 먹습니다.' },
      ja: { name: 'ミークアン（クアンナム風汁なし混ぜ麺）', tag: '濃厚エビ豚スープと黒ごま焼きせんべい', story: 'ピーナッツオイルが香る平打ち米麺に、エビと豚肉の旨味が凝縮された少量の濃厚スープをかけ、香ばしい黒ごまライスクラッカーを割り入れて楽しみます。' },
      ru: { name: "Лапша Ми Куанг с креветками, свининой и яйцом", tag: "Насыщенный бульон с креветками и кунжутный рисовый крекер", story: "Плоскую рисовую лапшу смазывают ароматным арахисовым маслом и подают с густой подливой из тушёных креветок и свинины. Блюдо дополняют жареным арахисом и хрустящими кунжутными рисовыми крекерами." },
    }
  },
  {
    id: '7', shopVi: 'Bún Bà Thuận', categoryKey: 'noodle', hours: '06:30 - 18:00', isCalm: true,
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=800&auto=format&fit=crop', lat: 15.8784, lng: 108.3278,
    translations: {
      vi: { name: 'Bún Mắm Nêm Heo Quay', tag: 'Mắm nêm cá cơm ủ chum & Mít non luộc', story: 'Bún tươi trộn cùng thịt heo quay da nổ giòn rụm, mít non luộc bùi ngọt, rưới mắm nêm cá cơm pha thơm bằm và tỏi ớt dậy vị.' },
      en: { name: 'Crispy Roast Pork Vermicelli', tag: 'Anchovy Pineapple Sauce & Young Jackfruit', story: 'Fresh rice vermicelli topped with crackling roast pork belly and tender boiled young jackfruit, tossed in pineapple-garlic fermented anchovy sauce.' },
      zh: { name: '脆皮烧肉菠萝鱼露拌米粉', tag: '传统发酵凤尾鱼酱配嫩菠萝蜜', story: '爽滑鲜米粉铺上外皮酥脆的烤五花肉与清甜水煮嫩菠萝蜜，淋上由凤尾鱼酱、碎菠萝与蒜辣椒调制而成的特色酱汁。' },
      ko: { name: '바삭한 구운 삼겹살 비빔 쌀국수', tag: '파인애플 멸치 소스 & 영 잭프루트', story: '신선한 쌀국수 위에 껍질이 바삭한 로스트 포크와 부드럽게 삶은 어린 잭프루트를 올리고, 파인애플과 마늘을 넣은 특제 피쉬소스로 비벼 먹습니다.' },
      ja: { name: 'カリカリ焼き豚の発酵魚醤ビーフン', tag: 'パイナップル入り魚醤だれと若ジャックフルーツ', story: '皮までパリパリに焼いたローストポークと柔らかい若ジャックフルーツを米麺にのせ、パイナップルとニンニクが香る特製発酵魚醤だれで和えて味わいます。' },
      ru: { name: "Рисовая вермишель с хрустящей жареной свининой и ферментированным рыбным соусом", tag: "Ферментированный анчоусный соус с ананасом и молодой джекфрут", story: "Свежую рисовую вермишель подают с жареной свиной грудинкой с хрустящей корочкой и нежным отварным молодым джекфрутом. Всё заправляют особым ферментированным анчоусным соусом с ананасом и чесноком." },
    }
  },
  {
    id: '8', shopVi: 'Hoành Thánh Anh Dũng', categoryKey: 'noodle', hours: '08:00 - 21:30', isCalm: true,
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=800&auto=format&fit=crop', lat: 15.8779, lng: 108.3262,
    translations: {
      vi: { name: 'Hoành Thánh Súp Tôm Tươi', tag: 'Vỏ bột mì cán mỏng & Nước dùng xương hầm', story: 'Lá hoành thánh cán mỏng mượt như lụa gói nhân tôm tươi giòn ngọt, nấu trong làn nước dùng xương ống hầm nấm đông cô thanh tao.' },
      en: { name: 'Silky Shrimp Wonton Noodle Soup', tag: 'Delicate Wheat Wrappers & Mushroom Bone Broth', story: 'Silky thin wheat wrappers cradling sweet river shrimp in a crystal-clear, slow-simmered pork bone and shiitake mushroom broth.' },
      zh: { name: '古镇鲜虾高汤云吞面', tag: '丝滑薄皮鲜虾云吞配香菇骨汤', story: '传承自十七世纪华人商贾的技艺，面皮薄如蝉翼，包裹弹牙河虾仁，配以猪筒骨与冬菇慢火熬制的清甜高汤。' },
      ko: { name: '올드타운 생새우 완탕면', tag: '실크처럼 얇은 만두피와 표고버섯 사골 육수', story: '비단처럼 얇고 부드러운 만두피에 탱글탱글한 생새우 소를 채워 넣고, 돼지 사골과 표고버섯으로 맑고 깊게 우려낸 육수에 담아냅니다.' },
      ja: { name: 'ホイアン風プリプリ海老ワンタンスープ', tag: '絹のように滑らかな皮と椎茸ボーンブロス', story: '17世紀の交易港時代から伝わるレシピ。透き通るように薄い皮で新鮮な川エビを包み、豚骨と椎茸でじっくり取った澄んだ黄金スープでいただきます。' },
      ru: { name: "Суп с вонтонами и свежими креветками по-хойански", tag: "Тонкое пшеничное тесто и бульон из костей с шиитаке", story: "Тончайшие листы пшеничного теста заворачивают вокруг сладких свежих речных креветок. Вонтоны подают в прозрачном ароматном бульоне, который долго варят из свиных костей и грибов шиитаке." },
    }
  },
  {
    id: '22', shopVi: 'Bún Nghệ Gánh Phố Cổ', categoryKey: 'noodle', hours: '14:00 - 20:00', isCalm: true,
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=800&auto=format&fit=crop', lat: 15.8776, lng: 108.3279,
    translations: {
      vi: { name: 'Bún Nghệ Xào Nghệ Tươi Rau Răm', tag: 'Nghệ sẻ giã tay vàng óng & Hương rau răm', story: 'Món ăn dân dã đậm tình xứ Quảng: bún gạo tươi xào nóng trên chảo gang cùng củ nghệ sẻ giã nhuyễn vàng ươm, hành tỏi phi thơm và thật nhiều rau răm cắt nhỏ.' },
      en: { name: 'Golden Fresh Turmeric Stir-Fried Vermicelli', tag: 'Hand-Pounded Wild Turmeric & Coriander', story: 'Rustic Quang comfort dish: fresh rice vermicelli wok-tossed with hand-pounded golden turmeric root, aromatic shallots, and generous Vietnamese coriander.' },
      zh: { name: '广南鲜姜黄香草炒米粉', tag: '手工捣碎鲜姜黄与水蓼香草热炒', story: '充满广南乡土风情的传统小吃：新鲜米线与手工捣碎的金黄鲜姜黄、红葱头在铁锅中大火快炒，撒上大量切碎的越南水蓼香草。' },
      ko: { name: '황금 생강황 라우람 볶음 쌀국수 (분응에)', tag: '절구에 찧은 생강황과 베트남 고수의 향연', story: '신선한 쌀국수를 절구에 찧은 황금빛 생강황, 샬롯과 함께 무쇠 팬에 볶아내어 몸에 좋고 향긋한 베트남 허브 라우람을 듬뿍 곁들인 요리입니다.' },
      ja: { name: '生ウコンと香草の黄金焼きビーフン（ブンゲ）', tag: '手搗き生ウコンとベトナムコリアンダーの香り', story: 'すり潰した鮮やかな生ウコンとエシャロットで米麺を香ばしく炒め、たっぷりのベトナムコリアンダー（ラウラム）を合わせた滋味深い郷土麺です。' },
      ru: { name: "Жареная рисовая вермишель с куркумой и вьетнамской зеленью", tag: "Свежая куркума, растёртая вручную, и ароматная зелень рау рам", story: "Домашнее блюдо провинции Куангнам: свежую рисовую вермишель быстро обжаривают в чугунной сковороде с растёртой вручную свежей куркумой и ароматным луком-шалотом. Перед подачей добавляют много мелко нарезанной вьетнамской зелени рау рам." },
    }
  },

  {
    id: '9', shopVi: 'Chè Cẩm Nam', categoryKey: 'vegan', hours: '09:00 - 22:00', isCalm: true,
    image: 'https://images.unsplash.com/photo-1563805042-7684c8a9e9cb?q=80&w=800&auto=format&fit=crop', lat: 15.8760, lng: 108.3300,
    translations: {
      vi: { name: 'Chè Bắp Non Cẩm Nam', tag: 'Bắp nếp non bãi bồi & Nước cốt dừa', story: 'Bắp nếp non vừa ngậm sữa trồng trên đất phù sa Cẩm Nam được bào mỏng, nấu lửa nhỏ cùng đường phèn, lá dứa và nước cốt dừa béo ngậy.' },
      en: { name: 'Cam Nam Baby Corn Sweet Soup', tag: 'Alluvial Island Milk-Corn & Coconut Cream', story: 'Milk-stage glutinous baby corn from Cam Nam alluvial island is thinly shaved and slow-simmered with rock sugar, pandan leaves, and rich coconut cream.' },
      zh: { name: '锦南岛椰香嫩玉米甜羹', tag: '冲积洲乳熟糯玉米配香兰椰浆', story: '选用锦南冲积岛上刚刚灌浆的鲜嫩糯玉米，削成薄片后与冰糖、班兰叶慢火熬煮，食用时淋上浓郁鲜榨椰浆。' },
      ko: { name: '깜남 섬 코코넛 초당옥수수 체 (Chè)', tag: '충적토 찰옥수수와 판단잎 코코넛 크림', story: '깜남 섬의 비옥한 충적토에서 자란 부드러운 어린 찰옥수수를 얇게 썰어 암설탕, 판단잎과 함께 끓여낸 뒤 고소한 코코넛 밀크를 얹어 먹습니다.' },
      ja: { name: 'カムナム島の若トウモロコシとココナッツのチェー', tag: '中洲で育った甘みコーンとパンダンココナッツ', story: 'カムナム島の肥沃な土壌で育ったミルクたっぷりの若いモチトウモロコシを薄く削り、氷砂糖とパンダンリーフで優しく煮込んだココナッツデザートです。' },
      ru: { name: "Сладкий кукурузный десерт Че из Камнама", tag: "Нежная клейкая кукуруза с наносных островных полей и кокосовое молоко", story: "Молодую клейкую кукурузу с плодородных наносных земель острова Камнам тонко нарезают и медленно варят с кусковым сахаром и листьями пандана. Перед подачей добавляют густое ароматное кокосовое молоко." },
    }
  },
  {
    id: '10', shopVi: 'Gánh Chè Ông Thiều', categoryKey: 'vegan', hours: '16:00 - 21:00', isCalm: false,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop', lat: 15.8805, lng: 108.3240,
    translations: {
      vi: { name: 'Chè Xí Mà Phù (Mè Đen Cổ Truyền)', tag: 'Mè đen xay cối đá & Thảo mộc dưỡng sinh', story: 'Hạt mè đen rang thơm xay nhuyễn bằng cối đá, nấu cùng bột sắn dây và thảo mộc Đông y tạo thành chén chè đen nhánh, ấm nóng bổ dưỡng.' },
      en: { name: 'Traditional Black Sesame Herbal Pudding', tag: 'Stone-Ground Black Sesame & Oriental Herbs', story: 'Century-old Hoi An delicacy made from stone-ground roasted black sesame cooked with arrowroot and medicinal herbs into a glossy, warming pudding.' },
      zh: { name: '古法石磨养生黑芝麻糊', tag: '百年传承石磨黑芝麻与草本配方', story: '会安流传近百年的养生甜品。精选黑芝麻炒香后以石磨研成细浆，加入葛根粉与传统草本慢火熬成乌黑亮泽、温润滋补的芝麻糊。' },
      ko: { name: '전통 맷돌 흑임자 한방 죽 (씨마푸)', tag: '100년 전통 맷돌 검은깨와 약초 레시피', story: '볶은 검은깨를 맷돌에 곱게 갈아 칡전분과 전통 약초를 넣고 푹 끓여낸 100년 전통의 따뜻하고 고소한 보양 디저트입니다.' },
      ja: { name: '黒ごまの薬膳おしるこ（シーマーフー）', tag: '石臼挽き黒ごまと東洋ハーブの百年レシピ', story: '香ばしく煎った黒ごまを石臼で滑らかに挽き、葛粉と漢方ハーブを加えてとろみをつけた、100年続くホイアン伝統の温かい養生スイーツです。' },
      ru: { name: "Традиционный десерт из чёрного кунжута Си Ма Фу", tag: "Чёрный кунжут, перетёртый на каменных жерновах, и восточные травы", story: "Знаменитый хойанский десерт готовят из обжаренного чёрного кунжута, который перетирают на каменных жерновах, а затем варят с крахмалом маранты и традиционными травами. Получается густой, тёплый и ароматный десерт." },
    }
  },
  {
    id: '11', shopVi: 'Tàu Phớ Sông Hoài', categoryKey: 'vegan', hours: '14:00 - 22:30', isCalm: true,
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop', lat: 15.8772, lng: 108.3275,
    translations: {
      vi: { name: 'Tàu Phớ Nước Đường Gừng Sẻ', tag: 'Đậu nành quê mềm mịn & Đường đen gừng ấm', story: 'Đậu hũ non làm từ đậu nành quê mềm tan đầu lưỡi, hớt từng lát mỏng bằng muôi đồng và chan nước đường đen thắng gừng sẻ thơm nồng.' },
      en: { name: 'Silky Tofu Pudding in Ginger Syrup', tag: 'Heirloom Soy Curd & Warm Spiced Ginger', story: 'Velvety soy pudding skimmed in paper-thin layers using a copper ladle and bathed in dark cane sugar syrup infused with aromatic local ginger.' },
      zh: { name: '怀河姜汁黑糖手工豆腐花', tag: '古法铜勺薄片豆花配老姜黑糖水', story: '选用当地非转基因黄豆手工点制的嫩豆花，用传统扁铜勺片成薄如纸张的豆花层，淋上老姜慢熬的温热黑糖水，入口即化。' },
      ko: { name: '생강 흑당 시럽 순두부 푸딩 (따우포)', tag: '수제 연두부와 따뜻한 생강 사탕수수 시럽', story: '전통 방식으로 만든 부드러운 순두부를 얇게 떠내어, 향긋한 토종 생강을 넣고 달인 따뜻한 흑설탕 시럽을 부어 먹는 디저트입니다.' },
      ja: { name: '生姜黒蜜のなめらか豆花（タウフォー）', tag: '銅杓子ですくう極薄豆腐と生姜シロップ', story: '地元産大豆で作る絹のように滑らかな豆腐プリンを銅の杓子で薄くすくい、香り高い生姜を効かせた温かい黒糖シロップをかけて味わいます。' },
      ru: { name: "Нежный соевый пудинг в сиропе из чёрного сахара и имбиря", tag: "Домашний шёлковистый тофу и тёплый имбирный сироп", story: "Нежный пудинг из местных соевых бобов тонкими слоями выкладывают медным черпаком и поливают тёплым сиропом из тростникового сахара с ароматным местным имбирём." },
    }
  },
  {
    id: '12', shopVi: 'Chay Tâm Quang', categoryKey: 'vegan', hours: '07:00 - 20:00', isCalm: true,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop', lat: 15.8792, lng: 108.3260,
    translations: {
      vi: { name: 'Cao Lầu Chay Thanh Tịnh', tag: 'Nấm đùi gà khìa ngũ vị & Ram giòn chay', story: 'Sợi mì Cao Lầu dai giòn kết hợp cùng nấm đông cô, nấm đùi gà khìa ngũ vị hương, đậu khuôn chiên vàng và rau thơm Trà Quế thuần chay.' },
      en: { name: 'Zen Plant-Based Cao Lau Noodles', tag: 'Five-Spice Braised Mushroom & Vegan Crisps', story: 'Authentic chewy Cao Lau noodles paired with five-spice braised king oyster mushrooms, crispy tofu skin, and fresh organic Tra Que herbs.' },
      zh: { name: '禅意五香杏鲍菇素高楼面', tag: '100%纯素五香卤菇配茶桂有机生菜', story: '保留会安高楼面独特的筋道口感，以五香慢卤杏鲍菇、香菇及酥脆腐皮代替肉类，搭配茶桂村有机香草，清爽回甘。' },
      ko: { name: '오향 새송이버섯 비건 까오러우', tag: '100% 식물성 오향 버섯조림과 바삭한 두부피', story: '쫄깃한 까오러우 면발에 오향 소스로 조린 새송이버섯과 표고버섯, 바삭한 유부 크래커, 짜꾸에 유기농 허브를 곁들인 순식물성 요리입니다.' },
      ja: { name: '精進カオラウ（五香エリンギと有機ハーブ）', tag: '100%植物性・五香粉香るキノコと揚げ湯葉', story: '伝統カオラウ麺のコシはそのままに、五香粉で甘辛く煮込んだエリンギと椎茸、カリカリの揚げ湯葉、チャークエ村の有機ハーブを添えた菜食麺です。' },
      ru: { name: "Постная лапша Каолау с грибами и травами", tag: "Грибы, тушённые с пятью специями, и хрустящая веганская добавка", story: "Упругую лапшу Каолау подают с шиитаке и вешенками, тушёнными с пятью специями, золотистым жареным тофу и свежей органической зеленью из деревни Ча Куэ. Полностью растительное блюдо." },
    }
  },
  {
    id: '23', shopVi: 'Chè Sen Cổ Tháp', categoryKey: 'vegan', hours: '10:00 - 22:00', isCalm: true,
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=800&auto=format&fit=crop', lat: 15.8771, lng: 108.3282,
    translations: {
      vi: { name: 'Chè Hạt Sen Nhãn Nhục Phố Cổ', tag: 'Sen bở hồ Tịnh Tâm & Long nhãn đường phèn', story: 'Hạt sen tươi ninh vừa chín tới giữ nguyên độ bùi bở mà không nát, lồng bên trong cùi nhãn nhục dẻo ngọt, nấu cùng đường phèn thanh mát giúp an thần.' },
      en: { name: 'Lotus Seed & Longan Rock Sugar Sweet Soup', tag: 'Velvety Lotus Seeds & Dried Longan Infusion', story: 'Tender lotus seeds tucked inside sweet dried longan fruit, gently poached in clear rock-sugar syrup scented with jasmine blossoms for a soothing dessert.' },
      zh: { name: '古镇冰糖桂圆抱莲子甜汤', tag: '软糯鲜莲子镶桂圆肉配茉莉冰糖水', story: '精选饱满鲜莲子慢火炖至软糯而不散，嵌入清甜桂圆肉中，佐以茉莉花香冰糖水，清心安神、温润甘甜。' },
      ko: { name: '호이안 연자육 용안 암설탕 화채 (체센)', tag: '부드러운 연꽃씨와 달콤한 용안육의 조화', story: '부드럽게 삶아낸 연꽃씨를 달콤한 건조 용안 과육 속에 넣어 재스민 향이 감도는 맑은 암설탕 시럽에 띄워 먹는 고급 전통 디저트입니다.' },
      ja: { name: '蓮の実と竜眼の氷砂糖コンポート（チェーセン）', tag: 'ほっくり蓮の実と竜眼のジャスミンシロップ煮', story: '煮崩れないよう丁寧に炊いた蓮の実を甘い竜眼の果肉で包み、ジャスミン香る澄んだ氷砂糖シロップでいただく上品な伝統甘味です。' },
      ru: { name: "Сладкий суп Че с семенами лотоса и лонганом", tag: "Нежные семена лотоса и сироп с лонганом и кусковым сахаром", story: "Свежие семена лотоса медленно варят до мягкости, сохраняя их форму, затем сочетают со сладкой мякотью лонгана. Десерт подают в лёгком сиропе из кускового сахара с тонким ароматом жасмина." },
    }
  },

  {
    id: '13', shopVi: 'Phố Ẩm Thực', categoryKey: 'snack', hours: '10:00 - 22:00', isCalm: true,
    image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?q=80&w=800&auto=format&fit=crop', lat: 15.8785, lng: 108.3255,
    translations: {
      vi: { name: 'Hoành Thánh Chiên Sốt Chua Ngọt', tag: 'Vỏ chiên phồng cánh bướm & Sốt dứa tôm', story: 'Lá hoành thánh chiên phồng giòn rụm như cánh bướm vàng, phủ lớp sốt sền sệt nấu từ cà chua, dứa chín, nấm mèo và tôm đất bằm.' },
      en: { name: 'Crispy Fried Wonton with Pineapple Salsa', tag: 'Golden Puff Wontons & Sweet-Sour Shrimp Glaze', story: 'Shrimp wonton wrappers deep-fried into airy golden crisps and crowned with a vibrant sweet-and-sour pineapple, tomato, and minced shrimp glaze.' },
      zh: { name: '凤梨鲜虾糖醋脆皮炸云吞', tag: '金黄蝴蝶脆皮配菠萝鲜虾糖醋汁', story: '会安特色创意小吃：云吞皮炸至金黄酥脆如蝴蝶展翅，上方浇满由新鲜菠萝、番茄、木耳和虾仁碎熬制的酸甜浓汁。' },
      ko: { name: '파인애플 새우 칠리 크리스피 완탕 튀김', tag: '바삭한 황금빛 만두피와 새콤달콤 새우 살사', story: '나비 날개처럼 바삭하게 튀겨낸 완탕피 위에 신선한 파인애플, 토마토, 다진 새우로 만든 새콤달콤한 특제 소스를 듬뿍 얹어냅니다.' },
      ja: { name: '揚げワンタンのパイナップル甘酢あんかけ', tag: 'パリパリ黄金ワンタンと海老パイナップル餡', story: '蝶の羽のようにパリッと揚げたワンタンの皮に、完熟パイナップル、トマト、刻みエビで作ったフルーティーな甘酢あんをたっぷりかけました。' },
      ru: { name: "Хрустящие жареные вонтоны с кисло-сладким ананасовым соусом", tag: "Золотистые хрустящие вонтоны и соус с креветками и ананасом", story: "Листы теста для вонтонов обжаривают до лёгкой золотистой хрустящей корочки, похожей на крылья бабочки, и покрывают густым кисло-сладким соусом из помидоров, спелого ананаса, древесных грибов и измельчённых креветок." },
    }
  },
  {
    id: '14', shopVi: 'Bờ Sông Hoài', categoryKey: 'snack', hours: '15:30 - 22:30', isCalm: false,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop', lat: 15.8768, lng: 108.3268,
    translations: {
      vi: { name: 'Thịt Xiên Nướng Cuốn Bánh Ướt', tag: 'Ướp mật ong ngũ vị & Nướng than hoa bờ sông', story: 'Thịt vai heo ướp sả, mật ong và ngũ vị hương nướng trên bếp than hồng, cuốn cùng bánh tráng mỏng, bánh ướt dẻo, khế chua và chấm tương đậu.' },
      en: { name: 'Charcoal Grilled Pork Skewers & Wet Rolls', tag: 'Honey Five-Spice Marinade & Double Rice Paper', story: 'Pork shoulder marinated in lemongrass, honey, and five-spice, grilled over glowing charcoal and wrapped in wet and dry rice paper with fresh herbs.' },
      zh: { name: '怀河炭烤蜜汁五香猪肉串卷', tag: '香茅蜜汁炭火现烤配双层米纸卷', story: '猪肩肉以香茅、五香粉与蜂蜜腌制后在炭火上烤至焦香，用干米纸夹湿米皮，卷入烤肉、酸杨桃与生菜，蘸花生酱食用。' },
      ko: { name: '호아이 강변 숯불 꿀돼지고기 꼬치쌈', tag: '레몬그라스 오향 양념과 이중 라이스페이퍼 쌈', story: '레몬그라스와 꿀, 오향으로 양념한 돼지고기를 숯불에 구워내어 마른 라이스페이퍼와 촉촉한 쌀피에 야채와 함께 싸서 땅콩 소스에 찍어 먹습니다.' },
      ja: { name: 'ホアイ川沿いの炭火焼き豚串と生春巻き', tag: '蜂蜜五香粉マリネと二層ライスペーパー巻き', story: 'レモングラスと蜂蜜、五香粉に漬け込んだ豚肉を炭火で香ばしく焼き、乾燥ライスペーパーと生米皮の二層で香草と一緒に巻いて味わいます。' },
      ru: { name: "Свинина на углях, завёрнутая в рисовую бумагу", tag: "Маринад с мёдом и пятью специями, приготовление на углях у реки", story: "Свиную лопатку маринуют с лемонграссом, мёдом и пятью специями, затем жарят на раскалённых углях. Мясо заворачивают в рисовую бумагу с мягкими рисовыми листами и свежей зеленью, подают с арахисовым соусом." },
    }
  },
  {
    id: '15', shopVi: 'Quán Bà Già', categoryKey: 'snack', hours: '08:00 - 17:30', isCalm: true,
    image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?q=80&w=800&auto=format&fit=crop', lat: 15.8750, lng: 108.3305,
    translations: {
      vi: { name: 'Bánh Đập Hến Trộn Cẩm Nam', tag: 'Bánh tráng đập giòn tan & Hến sông xào rau răm', story: 'Hai lớp bánh tráng nướng kẹp bánh ướt nóng ở giữa đập nhẹ cho dính vào nhau, dùng để xúc hến cồn Cẩm Nam xào sả ớt và đậu phộng rang.' },
      en: { name: 'Cracked Rice Paper & Stir-Fried Baby Clams', tag: 'Crispy-Wet Layered Rice Paper & River Clams', story: 'Two toasted rice crackers sandwiching a warm steamed rice sheet—cracked by hand and used to scoop up savory stir-fried Cam Nam river baby clams.' },
      zh: { name: '锦南香炒河蚬配脆拍米饼', tag: '双层脆米饼夹软米皮配香茅炒河蚬', story: '两片炭烤脆米饼中间夹一层温热软米皮，用手轻拍使其贴合，用来舀食以香茅、辣椒、花生爆炒的锦南河鲜小蚬肉。' },
      ko: { name: '바삭한 반답 크래커와 깜남 재첩 볶음', tag: '겹겹이 깨먹는 라이스페이퍼와 매콤한 재첩 볶음', story: '구운 라이스크래커 사이에 촉촉한 쌀피를 끼워 손으로 톡 깨뜨린 뒤, 레몬그라스와 고추로 볶아낸 깜남 강 재첩을 듬뿍 얹어 먹습니다.' },
      ja: { name: 'バインダップ（割れせんべい）とシジミ炒め', tag: 'パリもち二層せんべいとカムナム産シジミの香味炒め', story: '焼きせんべいの間に蒸し米シートを挟んで手で割って食べるユニークな料理。レモングラスと香草で炒めたカムナム島のシジミをのせていただきます。' },
      ru: { name: "Хрустящая рисовая лепёшка с жареными моллюсками из Камнама", tag: "Хрустящие и мягкие слои рисовой лепёшки с речными моллюсками", story: "Два хрустящих рисовых крекера соединяют тёплым мягким рисовым листом и слегка прижимают руками. Ими удобно зачерпывать мелких речных моллюсков из Камнама, обжаренных с лемонграссом, перцем чили и арахисом." },
    }
  },
  {
    id: '16', shopVi: 'Gánh Chùa Cầu', categoryKey: 'snack', hours: '14:00 - 21:00', isCalm: true,
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=800&auto=format&fit=crop', lat: 15.8769, lng: 108.3262,
    translations: {
      vi: { name: 'Bánh Bèo Chén & Bánh Xoài Phố Cổ', tag: 'Ăn bằng dao tre vót mỏng & Nhân tôm thịt đỏ', story: 'Bánh bèo đổ trong chén sành nhỏ có xoáy đồng tiền chứa nhân tôm thịt rim, thưởng thức bằng thanh dao tre vót mỏng truyền thống.' },
      en: { name: 'Earthenware Water Fern Cakes & Mango Cake', tag: 'Eaten with Bamboo Blade & Savory Shrimp Center', story: 'Steamed rice cakes in tiny clay cups topped with savory shrimp paste, traditionally cut and eaten using a thin hand-carved bamboo blade.' },
      zh: { name: '日本桥小碗浮萍粿与芒果糯米糕', tag: '传统竹刀挑食小碗米粿配虾肉臊子', story: '装在小陶碗中蒸熟的纯白米粿，中央凹陷处盛满红亮鲜虾猪肉臊子，遵循古法使用削薄的竹片刀划开享用。' },
      ko: { name: '접시꽃 쌀떡 (반베오) & 망고 찹쌀떡', tag: '대나무 칼로 떠먹는 전통 도자기 종지 떡', story: '작은 도자기 종지에 쪄낸 부드러운 쌀떡 위에 새우 돼지고기 토핑을 올리고, 젓가락 대신 얇게 깎은 대나무 칼로 잘라 먹는 전통 간식입니다.' },
      ja: { name: '小鉢バインベオとホイアン風マンゴー餅', tag: '竹ベラで味わう蒸し米粉餅と海老そぼろ', story: '小さな陶器の小鉢で蒸し上げた米粉生地の中央にエビと豚肉のそぼろをのせ、伝統的な竹ベラで切り分けながら味わう風情あるおやつです。' },
      ru: { name: "Бань Бео в керамических чашечках и манговый пирожок", tag: "Традиционная бамбуковая лопаточка и начинка из креветок со свининой", story: "Нежные рисовые пирожки готовят на пару в маленьких керамических чашечках и добавляют в углубление ароматную начинку из креветок и свинины. По традиции их едят тонкой бамбуковой лопаточкой." },
    }
  },
  {
    id: '24', shopVi: 'Lò Bánh Đậu Xanh Bà Trinh', categoryKey: 'snack', hours: '07:30 - 21:00', isCalm: true,
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=800&auto=format&fit=crop', lat: 15.8783, lng: 108.3259,
    translations: {
      vi: { name: 'Bánh Đậu Xanh Nhân Thịt Nướng Củi', tag: 'Vị ngọt đậu xanh quyện nhân mỡ thịt mặn mà', story: 'Đặc sản tiến vua độc đáo của Hội An: vỏ bánh làm từ đậu xanh nguyên hạt xay mịn đóng khuôn chữ nhật, bên trong ẩn giấu nhân thịt heo rim mỡ hành mặn ngọt, nướng trên than củi thơm lừng.' },
      en: { name: 'Charcoal-Baked Savory Mung Bean Cake', tag: 'Sweet Mung Bean Crust & Savory Pork Filling', story: 'A unique sweet-and-savory royal delicacy of Hoi An: finely ground mung bean paste molded around a seasoned pork belly center, baked over charcoal until fragrant.' },
      zh: { name: '会安炭烤咸肉馅绿豆糕', tag: '清甜绿豆外皮包裹咸香猪油葱肉馅', story: '会安独有的咸甜交融宫廷名点：外层为细腻绵密的纯绿豆糕，内馅藏着以葱油与黑胡椒腌制的咸香猪肉，经炭火慢烘至外酥内润。' },
      ko: { name: '호이안 숯불 구이 고기소 녹두전병', tag: '달콤한 녹두 앙금과 짭조름한 돼지고기 소의 조화', story: '달콤하고 고소한 녹두 가루 반죽 속에 후추와 파기름으로 양념한 짭조름한 돼지고기 소를 넣고 숯불에 구워낸 호이안만의 단짠 황실 다과입니다.' },
      ja: { name: 'ホイアン伝統・豚肉入り炭火焼き緑豆落雁', tag: '甘い緑豆生地と塩気のある豚肉餡の絶妙な調和', story: 'きめ細かな緑豆の甘い生地の中に、黒胡椒とネギ油で味付けした豚肉餡を包み、炭火で香ばしく焼き上げた甘じょっぱい伝統銘菓です。' },
      ru: { name: "Традиционный пирожок из маша с мясной начинкой", tag: "Сладкая оболочка из маша и пикантная свиная начинка", story: "Необычное хойанское лакомство, которое когда-то преподносили императорскому двору. Нежную массу из маша формуют вокруг начинки из свинины с луком и специями, затем запекают на древесных углях до появления аппетитного аромата." },
    }
  },

  {
    id: '17', shopVi: 'Nước Mót Hội An', categoryKey: 'drink', hours: '08:00 - 21:30', isCalm: false,
    image: 'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?q=80&w=800&auto=format&fit=crop', lat: 15.87818, lng: 108.32648,
    translations: {
      vi: { name: 'Trà Thảo Mộc Sả Chanh Cánh Sen', tag: 'Công thức 9 vị thảo mộc cổ phương & Hoa sen', story: 'Thức uống thanh nhiệt nấu từ la hán quả, kim ngân hoa, cam thảo, hoa cúc, sả tươi và chanh, điểm xuyết cánh sen hồng thanh tao.' },
      en: { name: 'Mot Lotus Petal Herbal Lemongrass Tea', tag: '9-Herb Ancient Infusion & Fresh Lotus Petal', story: 'Iconic refreshing herbal elixir brewed from monk fruit, honeysuckle, licorice root, chrysanthemum, lemongrass, and lime, adorned with a pink lotus petal.' },
      zh: { name: '会安荷花瓣九味草本柠檬香茅茶', tag: '古法九味草本凉茶配鲜粉荷花瓣', story: '由罗汉果、金银花、甘草、菊花、新鲜香茅、青柠与蜂蜜慢熬而成的解暑草本茶，杯口点缀一片清雅的粉红荷花瓣。' },
      ko: { name: '연꽃잎 레몬그라스 한방 허브티 (느억못)', tag: '9가지 전통 약초 블렌딩과 핑크 연꽃잎 장식', story: '나한과, 인동초, 감초, 국화, 신선한 레몬그라스와 라임을 우려낸 상쾌한 한방 허브차로, 분홍빛 연꽃잎 한 장을 띄워내는 호이안의 명물입니다.' },
      ja: { name: '蓮の花びら添え・9種ハーブのレモングラス茶', tag: '古方9種ブレンドの涼茶とピンクの蓮の花びら', story: '羅漢果、スイカズラ、甘草、菊花、生レモングラス、ライムを煎じた爽やかなハーブティー。可憐な蓮の花びらが添えられたホイアン名物の一杯です。' },
      ru: { name: "Травяной чай с лемонграссом и лепестками лотоса", tag: "Старинный настой из девяти трав и свежие лепестки лотоса", story: "Освежающий травяной напиток готовят из плодов монашеского фрукта, жимолости, солодки, хризантемы, свежего лемонграсса и лайма. При подаче напиток украшают нежным розовым лепестком лотоса." },
    }
  },
  {
    id: '18', shopVi: 'Faifo Roastery', categoryKey: 'drink', hours: '07:00 - 21:30', isCalm: true,
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop', lat: 15.8762, lng: 108.3255,
    translations: {
      vi: { name: 'Cà Phê Phin Rang Mộc Kem Muối Biển', tag: 'Hạt cà phê rang mộc & Kem muối Cửa Đại', story: 'Cà phê rang mộc pha bằng phin nhôm truyền thống nhỏ từng giọt sánh đặc, hòa quyện cùng lớp kem muối biển béo mặn dịu dàng.' },
      en: { name: 'Artisan Phin-Drip Sea Salt Coffee', tag: 'Small-Batch Roasted Beans & Cua Dai Salt Cream', story: 'Small-batch roasted highland coffee slow-dripped through a traditional filter and topped with a velvety layer of Cua Dai sea-salt cream.' },
      zh: { name: '古镇滴漏海盐奶盖手烘咖啡', tag: '传统铝制滴漏壶萃取配楚带海盐奶盖', story: '精选高原咖啡豆小批量原味烘焙，通过传统越式滴漏壶慢速萃取出醇厚咖啡液，覆上一层绵密咸香的海盐奶盖。' },
      ko: { name: '전통 핀 드립 씨솔트 크림 커피', tag: '직화 로스팅 원두와 부드러운 바다소금 크림', story: '소량씩 직접 로스팅한 원두를 베트남 전통 핀 드리퍼로 진하게 내린 뒤, 달콤하고 짭조름한 바다소금 크림을 듬뿍 올린 스페셜티 커피입니다.' },
      ja: { name: '自家焙煎ベトナム雫出し・海塩クリームコーヒー', tag: '伝統フィン抽出とクアダイ海塩の濃厚クリーム', story: '少量ずつ自家焙煎した高原コーヒー豆を伝統のアルミフィルターでじっくり抽出し、ほんのり塩っぱい海塩ホイップクリームを重ねた至福の一杯です。' },
      ru: { name: "Вьетнамский кофе фини с кремом из морской соли", tag: "Свежая обжарка кофе и нежный крем с морской солью Куадай", story: "Кофейные зёрна небольшой партии обжаривают и медленно заваривают во вьетнамском фильтре фини. Напиток дополняют нежным кремом с морской солью из Куадай, создающим мягкий баланс вкусов." },
    }
  },
  {
    id: '19', shopVi: 'Dừa Cẩm Thanh', categoryKey: 'drink', hours: '08:00 - 21:00', isCalm: true,
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=800&auto=format&fit=crop', lat: 15.8758, lng: 108.3295,
    translations: {
      vi: { name: 'Nước Dừa Tắc Rừng Dừa Bảy Mẫu', tag: 'Dừa xiêm tươi Cẩm Thanh & Mứt quất hồng bì', story: 'Nước dừa xiêm ngọt mát hái từ rừng dừa Cẩm Thanh pha cùng nước cốt tắc chín vàng và mứt quất ngâm đường phèn thanh giọng.' },
      en: { name: 'Bay Mau Forest Kumquat Coconut Juice', tag: 'Fresh Cam Thanh Coconut & Candied Kumquat', story: 'Sweet young coconut water harvested from Cam Thanh palm forest blended with freshly squeezed kumquat juice and candied citrus peel.' },
      zh: { name: '七亩椰林金桔冰糖鲜椰汁', tag: '锦清生态水椰林鲜椰水配蜜饯金桔', story: '采摘自会安七亩水椰林的清甜嫩椰水，加入鲜榨金桔汁与冰糖蜜饯金桔皮，果香浓郁、生津止渴。' },
      ko: { name: '바이마우 코코넛 숲 금귤 코코넛 주스', tag: '깜탄 영 코코넛 워터와 달콤한 금귤 청', story: '깜탄 코코넛 숲에서 수확한 달콤한 코코넛 워터에 상큼한 생금귤 즙과 당절임 금귤을 더해 갈증을 단번에 날려주는 음료입니다.' },
      ja: { name: 'カムタン椰子の森・金柑ココナッツジュース', tag: '採れたてヤシの実ジュースと氷砂糖漬け金柑', story: 'カムタンの椰子の森で収穫された甘いヤシの実の果汁に、搾りたての金柑と氷砂糖で煮た金柑コンポートを合わせたトロピカルドリンクです。' },
      ru: { name: "Кокосовый напиток с кумкватом из пальмового леса Баймау", tag: "Свежая кокосовая вода Камтханя и засахаренный кумкват", story: "Сладкую воду молодых кокосов из пальмового леса Камтхань смешивают со свежевыжатым соком кумквата и засахаренной цитрусовой цедрой. Освежающий тропический напиток с ярким ароматом." },
    }
  },
  {
    id: '20', shopVi: 'Trà Sông Hoài', categoryKey: 'drink', hours: '09:00 - 22:00', isCalm: true,
    image: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?q=80&w=800&auto=format&fit=crop', lat: 15.8774, lng: 108.3266,
    translations: {
      vi: { name: 'Trà Hoa Đậu Biếc Mật Ong Rừng', tag: 'Lên màu tím biếc tự nhiên & Nha đam giòn mát', story: 'Hoa đậu biếc phơi khô hãm nước sôi gặp cốt chanh tươi chuyển sang sắc tím huyền ảo, kết hợp mật ong rừng, hạt chia và nha đam giòn mát.' },
      en: { name: 'Butterfly Pea Flower & Wild Honey Tea', tag: 'Natural Lantern-Violet Tea & Crisp Aloe Vera', story: 'Sun-dried butterfly pea flowers transform from deep blue to lantern-violet with a squeeze of fresh lime, finished with wild honey and aloe vera.' },
      zh: { name: '怀河蝶豆花森林野蜂蜜柠檬茶', tag: '天然梦幻紫罗兰茶汤配脆芦荟与奇亚籽', story: '天然晒干的蝶豆花冲泡出深蓝茶汤，滴入鲜青柠汁瞬间化作古镇灯笼般的梦幻紫色，调入森林野蜂蜜、奇亚籽与爽脆芦荟。' },
      ko: { name: '버터플라이피 야생꿀 알로에 아이스티', tag: '천연 보랏빛 허브티와 아삭한 알로에 & 치아씨드', story: '푸른 빛깔의 버터플라이피 꽃차에 생라임즙을 더해 호이안 등불처럼 신비로운 보랏빛으로 변신시킨 뒤, 야생꿀과 알로에를 넣어 즐깁니다.' },
      ja: { name: 'バタフライピーと森の蜂蜜・アロエハーブティー', tag: 'ライムで紫に変わる幻想的なお茶とアロエ果肉', story: '青いバタフライピーのお茶に生ライムを絞ると、ホイアンのランタンのような美しい紫色に変化。森の蜂蜜とアロエ、チアシード入りで爽やかです。' },
      ru: { name: "Чай из мотылькового горошка с лесным мёдом и алоэ", tag: "Натуральный фиолетовый настой с лаймом и хрустящим алоэ", story: "Высушенные цветы мотылькового горошка заваривают до насыщенного синего цвета. После добавления свежего лайма напиток приобретает фиолетовый оттенок, а лесной мёд, семена чиа и алоэ делают его особенно освежающим." },
    }
  },
  {
    id: '25', shopVi: 'Trà Quán Cổ Faifo', categoryKey: 'drink', hours: '08:00 - 22:00', isCalm: true,
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=800&auto=format&fit=crop', lat: 15.8778, lng: 108.3269,
    translations: {
      vi: { name: 'Trà Gừng Sả Quế Mật Ong Ấm Cổ', tag: 'Gừng sẻ nướng, Quế Trà My & Mật ong rừng', story: 'Thức uống ấm áp chuẩn vị phố cổ vào chiều mưa hay đêm gió sông Hoài: củ gừng sẻ nướng thơm đun cùng vỏ quế Trà My cay ngọt, sả tươi và mật ong rừng nguyên chất.' },
      en: { name: 'Warm Tra My Cinnamon & Roasted Ginger Tea', tag: 'Char-Roasted Ginger, Tra My Cinnamon & Wild Honey', story: 'Soothing heritage infusion for breezy evenings by Hoai River: fire-roasted local ginger simmered with prized Tra My cinnamon bark, lemongrass, and wild honey.' },
      zh: { name: '古镇茶嵋肉桂烤老姜暖心茶', tag: '炭烤老姜配广南茶嵋肉桂与野蜂蜜', story: '怀河夜风中最温暖的古法茶饮：选用炭火微烤的当地小黄姜，与享有盛名的广南茶嵋肉桂皮、香茅慢火同煮，调入纯正森林野蜂蜜。' },
      ko: { name: '짜미 계피 & 구운 생강 야생꿀 온차', tag: '불에 구운 토종 생강과 명품 짜미 시나몬 블렌드', story: '선선한 호아이 강변의 밤을 따뜻하게 녹여주는 전통 차입니다. 불에 구워 향을 낸 생강과 명품 짜미 계피, 레몬그라스를 우려내고 야생꿀을 더했습니다.' },
      ja: { name: 'チャーミー産シナモンと焼き生姜の蜂蜜ホットティー', tag: '炙り生姜と名産チャーミー桂皮の温活ハーブ茶', story: '直火で炙った香り高い地生姜と、クアンナム名産の最高級チャーミーシナモン、レモングラスをじっくり煮出し、森の蜂蜜を加えた心温まる一杯です。' },
      ru: { name: "Тёплый чай с имбирём, лемонграссом, корицей и мёдом", tag: "Обжаренный имбирь, корица Чами и натуральный лесной мёд", story: "Уютный традиционный напиток для прохладных вечеров у реки Хоай. Ароматный местный имбирь, слегка обжаренный на огне, медленно заваривают с корицей Чами и свежим лемонграссом, затем добавляют натуральный лесной мёд." },
    }
  }
];

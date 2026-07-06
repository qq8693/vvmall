// Lulis Shop 数据文件
// 商品与分类数据（图片来源于原店铺真实素材，每个商品含多张细节图）

const CATEGORIES = [
  { id: "mens-shoes", name: "👞 Men's shoes" },
  { id: "wallets", name: "👛 Wallets" },
  { id: "belts", name: "Belts" },
  { id: "bags-top", name: "Bag 👜 top quality" },
  { id: "women-bags", name: "女包 Women bags" },
  { id: "men-bags", name: "男包 Men's bags" },
  { id: "women-wallets", name: "女士钱包手包" },
  { id: "women-shoes-cheap", name: "🩴 Women's shoes (cheap)" },
  { id: "perfumes", name: "💄 Perfumes" },
  { id: "watches", name: "⌚ Watches" },
  { id: "sneakers", name: "👟 Sneakers" },
  { id: "men-clothes", name: "👕 Men's clothes" },
  { id: "accessories", name: "👓🧣🧢🧤" },
  { id: "women-shoes", name: "👠 Women's shoes" },
  { id: "jewelers", name: "💍 Jewelers" },
  { id: "bags-hq", name: "💼 High quality bags" },
  { id: "women-clothing", name: "👗 Women's clothing" },
  { id: "ungrouped", name: "未分组" }
];

const HOST = "https://xcimg.szwego.com";
// 缩略图（封面）
const thumb = (p) => `${HOST}${p}?imageView2/2/w/310/h/310/format/jpg`;
// 大图（灯箱/详情页）
const big = (p) => `${HOST}${p}?imageMogr2/auto-orient/thumbnail/!800x800r/quality/100/format/jpg`;

const PRODUCTS = [
  {
    id: "p1",
    category: "belts",
    cover: thumb("/img/a7699d41/20260701/i1782894396045_2412_0_0.jpg"),
    date: "2026-07-01",
    isNew: true,
    title: "古奇 Gucci 💕自动带腰带",
    desc: "品名：古奇.Gucci 💕自动带\n材质：原单牛皮腰带 专柜原单品质、做工精细，时尚大牌，送人自用首选\n包装：请认准如图专柜包装💕赠送打孔器💞手提袋💕专柜礼盒💍宽度3.5CM",
    price: "¥358",
    images: [
      big("/img/854f59c2/20260120/i1768906583174_1651_0_6.jpg"),
      big("/img/854f59c2/20260120/i1768906590268_5420_0_0.jpg"),
      big("/img/854f59c2/20260120/i1768906583883_3267_0_0.jpg"),
      big("/img/854f59c2/20260120/i1768906582061_3321_0_1.jpg"),
      big("/img/854f59c2/20260120/i1768906590912_2919_0_1.jpg"),
      big("/img/854f59c2/20260120/i1768906590207_6992_0_2.jpg"),
      big("/img/854f59c2/20260120/i1768906591406_4783_0_3.jpg"),
      big("/img/854f59c2/20260120/i1768906583877_8760_0_2.jpg"),
      big("/img/854f59c2/20260120/i1768906581974_2698_0_3.jpg")
    ]
  },
  {
    id: "p2",
    category: "belts",
    cover: thumb("/img/3ab6750f/20260704/a1783166489348_7205.jpg"),
    date: "2026-07-04",
    isNew: true,
    title: "爱马仕 Hermes ✈️原单腰带",
    desc: "🎁品名：爱马仕 Hermes ✈️原单\n🎁材料：🐂百分百头层牛皮，保证真皮。24k纯钢扣🌈双面可用✨专柜同等质量，送人自用首选✈️\n🎁包装：请认准如图专柜包装，赠送打孔器，银联发票，宽度3.8cm",
    price: "¥458",
    images: [
      big("/img/854f59c2/20250902/i1756800417390_2274_0_6.jpg"),
      big("/img/854f59c2/20250902/i1756800427185_2022_0_0.jpg"),
      big("/img/854f59c2/20250902/i1756800417439_9899_0_0.jpg"),
      big("/img/854f59c2/20250902/i1756800417347_4044_0_1.jpg"),
      big("/img/854f59c2/20250902/i1756800428042_1820_0_1.jpg"),
      big("/img/854f59c2/20250902/i1756800427912_5327_0_2.jpg"),
      big("/img/854f59c2/20250902/i1756800427150_9651_0_3.jpg"),
      big("/img/854f59c2/20250902/i1756800417299_6348_0_2.jpg"),
      big("/img/854f59c2/20250902/i1756800418541_5136_0_3.jpg")
    ]
  },
  {
    id: "p3",
    category: "belts",
    cover: thumb("/img/834e1079/20260426/a1777162033751_3432.jpg"),
    date: "2026-04-26",
    isNew: false,
    title: "LV 路易威登 💕原单腰带",
    desc: "品名：LV..路易..威登💕原单\n材质：原单牛皮腰带 百分百头层牛皮腰带✨保证真皮钢扣，专柜原单品质、做工精细，时尚大牌，送人自用首选\n包装：请认准如图专柜包装💕赠送打孔器💞手提袋💕专柜礼盒💍宽度3.5CM",
    price: "¥398",
    images: [
      big("/1566491638_161588465_0.jpg"),
      big("/1566491629_3571165422_0.jpg"),
      big("/1566491617_1396951947_0.jpg"),
      big("/1566491598_3475957486_0.jpg"),
      big("/1566491598_3452487088_1.jpg"),
      big("/1566491598_2485141932_2.jpg"),
      big("/1566491598_3316652616_3.jpg"),
      big("/1566491549_913851341_0.jpg"),
      big("/1566491549_71671167_1.jpg"),
      big("/1566491549_1239547345_2.jpg"),
      big("/1566491549_1757046330_3.jpg"),
      big("/1566491483_3198430158_0.jpg"),
      big("/1566491483_3583689397_1.jpg"),
      big("/1566491483_1049109282_2.jpg"),
      big("/1566491483_1310666519_3.jpg")
    ]
  },
  {
    id: "p4",
    category: "women-bags",
    cover: thumb("/img/2e2ab035/20260702/a1782969116550_2005.jpg"),
    date: "2026-07-02",
    isNew: true,
    title: "女包-爱马仕 Hermes",
    desc: "品名：爱马仕 Hermes 女包\n材质：原单进口真皮，做工精细，专柜同等品质✨\n包装：专柜包装💕防尘袋💕手提袋💕专柜礼盒",
    price: "¥1280",
    images: [
      big("/img/854f59c2/20251113/i1763004550620_1490_0_6.jpg"),
      big("/img/854f59c2/20251113/i1763004566519_2701_0_0.jpg"),
      big("/img/854f59c2/20251113/i1763004549380_3947_0_0.jpg"),
      big("/img/854f59c2/20251113/i1763004550558_7332_0_1.jpg"),
      big("/img/854f59c2/20251113/i1763004566494_75_0_1.jpg"),
      big("/img/854f59c2/20251113/i1763004566584_2625_0_2.jpg"),
      big("/img/854f59c2/20251113/i1763004566521_6669_0_3.jpg"),
      big("/img/854f59c2/20251113/i1763004549336_8480_0_2.jpg"),
      big("/img/854f59c2/20251113/i1763004549360_4530_0_3.jpg")
    ]
  },
  {
    id: "p5",
    category: "women-bags",
    cover: thumb("/img/854f59c2/20251118/i1763453979856_4941_0_5.jpg"),
    date: "2025-11-18",
    isNew: false,
    title: "女包-LV 路易威登手提包",
    desc: "品名：LV 路易威登女包\n材质：原单进口涂层帆布+真皮饰边，做工精细✨\n包装：专柜包装💕防尘袋💕手提袋💕专柜礼盒",
    price: "¥1180",
    images: [
      big("/img/854f59c2/20251118/i1763453979856_4941_0_5.jpg"),
      big("/img/854f59c2/20251118/i1763453993383_5132_0_0.jpg"),
      big("/img/854f59c2/20251118/i1763454005213_2677_0_7.jpg"),
      big("/img/854f59c2/20251118/i1763453981166_6285_0_0.jpg"),
      big("/img/854f59c2/20251118/i1763453979823_1141_0_1.jpg"),
      big("/img/854f59c2/20251118/i1763453981112_5722_0_2.jpg"),
      big("/img/854f59c2/20251118/i1763453994314_4532_0_1.jpg"),
      big("/img/854f59c2/20251118/i1763453993443_9920_0_2.jpg"),
      big("/img/854f59c2/20251118/i1763453994269_6645_0_3.jpg")
    ]
  },
  {
    id: "p6",
    category: "women-bags",
    cover: thumb("/img/854f59c2/20250110/i1736442081982_27_0_6.jpg"),
    date: "2025-01-10",
    isNew: false,
    title: "女包-Chanel 香奈儿",
    desc: "品名：Chanel 香奈儿女包\n材质：原单羊皮，五金配件✨\n包装：专柜包装💕防尘袋💕手提袋💕专柜礼盒",
    price: "¥1380",
    images: [
      big("/img/854f59c2/20250110/i1736442081982_27_0_6.jpg"),
      big("/img/854f59c2/20250110/i1736442082329_9682_0_0.jpg"),
      big("/img/854f59c2/20250110/i1736442092947_3444_0_0.jpg"),
      big("/img/854f59c2/20250110/i1736442081532_4699_0_1.jpg"),
      big("/img/854f59c2/20250110/i1736442092719_1314_0_1.jpg"),
      big("/img/854f59c2/20250110/i1736442081860_6953_0_2.jpg"),
      big("/img/854f59c2/20250110/i1736442092832_655_0_2.jpg"),
      big("/img/854f59c2/20250110/i1736442093186_9491_0_3.jpg"),
      big("/img/854f59c2/20250110/i1736442081638_6856_0_3.jpg")
    ]
  },
  {
    id: "p7",
    category: "women-bags",
    cover: thumb("/img/854f59c2/20250527/i1748280339748_5466_0_6.jpg"),
    date: "2025-05-27",
    isNew: false,
    title: "女包-Celine 赛琳",
    desc: "品名：Celine 赛琳女包\n材质：原单真皮，经典款式✨\n包装：专柜包装💕防尘袋💕手提袋💕专柜礼盒",
    price: "¥1080",
    images: [
      big("/img/854f59c2/20250527/i1748280339748_5466_0_6.jpg"),
      big("/img/854f59c2/20250527/i1748280351271_4776_0_0.jpg"),
      big("/img/854f59c2/20250527/i1748280340862_904_0_0.jpg"),
      big("/img/854f59c2/20250527/i1748280339656_6688_0_1.jpg"),
      big("/img/854f59c2/20250527/i1748280351253_1205_0_1.jpg"),
      big("/img/854f59c2/20250527/i1748280352057_7525_0_2.jpg"),
      big("/img/854f59c2/20250527/i1748280339665_9128_0_2.jpg"),
      big("/img/854f59c2/20250527/i1748280351328_3026_0_3.jpg"),
      big("/img/854f59c2/20250527/i1748280339765_4388_0_3.jpg")
    ]
  },
  {
    id: "p8",
    category: "women-bags",
    cover: thumb("/img/854f59c2/20240908/i1725727814_5332_0.jpg"),
    date: "2024-09-08",
    isNew: false,
    title: "女包-巴黎世家 Balenciaga",
    desc: "品名：巴黎世家 Balenciaga 女包\n材质：原单真皮，时尚大牌✨\n包装：专柜包装💕防尘袋💕手提袋💕专柜礼盒",
    price: "¥980",
    images: [
      big("/img/854f59c2/20240908/i1725727814_5332_0.jpg"),
      big("/img/854f59c2/20240908/i1725727809_8327_0.jpg"),
      big("/img/854f59c2/20240908/i1725727800_6850_0.jpg"),
      big("/img/854f59c2/20240908/i1725727792_9036_8.jpg"),
      big("/img/854f59c2/20240908/i1725727791_614_1.jpg"),
      big("/img/854f59c2/20240908/i1725727792_2531_3.jpg"),
      big("/img/854f59c2/20240908/i1725727792_1239_4.jpg"),
      big("/img/854f59c2/20240908/i1725727779_2479_2.jpg"),
      big("/img/854f59c2/20240908/i1725727780_6382_6.jpg"),
      big("/img/854f59c2/20240908/i1725727779_6171_1.jpg"),
      big("/img/854f59c2/20240908/i1725727779_2913_4.jpg"),
      big("/img/854f59c2/20240908/i1725727768_9177_2.jpg"),
      big("/img/854f59c2/20240908/i1725727769_4023_6.jpg"),
      big("/img/854f59c2/20240908/i1725727768_4531_3.jpg"),
      big("/img/854f59c2/20240908/i1725727768_6720_4.jpg")
    ]
  },
  {
    id: "p9",
    category: "women-bags",
    cover: thumb("/20200519/i1589898232_4203_0.jpg"),
    date: "2024-05-19",
    isNew: false,
    title: "女包-Prada 普拉达",
    desc: "品名：Prada 普拉达女包\n材质：原单尼龙+真皮，经典款✨\n包装：专柜包装💕防尘袋💕手提袋💕专柜礼盒",
    price: "¥980",
    images: [
      big("/20200519/i1589898232_4203_0.jpg"),
      big("/20200519/i1589898206_2360_0.jpg"),
      big("/20200519/i1589898206_1668_1.jpg"),
      big("/20200519/i1589898206_4245_2.jpg"),
      big("/20200519/i1589898206_3716_5.jpg"),
      big("/20200519/i1589898192_4221_0.jpg"),
      big("/20200519/i1589898192_7634_2.jpg"),
      big("/20200519/i1589898192_3369_3.jpg"),
      big("/20200519/i1589898192_848_4.jpg"),
      big("/20200519/i1589898153_1724_0.jpg"),
      big("/20200519/i1589898153_8170_2.jpg"),
      big("/20200519/i1589898153_4697_3.jpg"),
      big("/20200519/i1589898153_9367_4.jpg")
    ]
  },
  {
    id: "p10",
    category: "women-bags",
    cover: thumb("/img/854f59c2/20250222/i1740237978199_3674_0_6.jpg"),
    date: "2025-02-22",
    isNew: false,
    title: "女包-Dior 迪奥",
    desc: "品名：Dior 迪奥女包\n材质：原单真皮，优雅款式✨\n包装：专柜包装💕防尘袋💕手提袋💕专柜礼盒",
    price: "¥1180",
    images: [
      big("/img/854f59c2/20250222/i1740237978199_3674_0_6.jpg"),
      big("/img/854f59c2/20250222/i1740237978076_6241_0_0.jpg"),
      big("/img/854f59c2/20250222/i1740238002251_5184_0_0.jpg"),
      big("/img/854f59c2/20250222/i1740237978121_6973_0_1.jpg"),
      big("/img/854f59c2/20250222/i1740238002920_8164_0_1.jpg"),
      big("/img/854f59c2/20250222/i1740238002293_7461_0_2.jpg"),
      big("/img/854f59c2/20250222/i1740237978894_4780_0_2.jpg"),
      big("/img/854f59c2/20250222/i1740238002881_2989_0_3.jpg"),
      big("/img/854f59c2/20250222/i1740237978117_31_0_3.jpg")
    ]
  },
  {
    id: "p11",
    category: "women-clothing",
    cover: thumb("/imgHD/2a1e00a1/20260705/cmp_i1783188637048_3614_0_0.jpg"),
    date: "2026-07-05",
    isNew: true,
    title: "� Women's clothing 时尚女装",
    desc: "品名：时尚连衣裙\n材质：真丝面料，柔软舒适\n尺码：S-XL\n包装：精美包装",
    price: "¥358",
    images: [
      big("/imgHD/2a1e00a1/20260705/cmp_i1783188637048_3614_0_0.jpg"),
      big("/imgHD/2a1e00a1/20260512/cmp_i1778525233611_2412_0_0.jpg")
    ]
  },
  {
    id: "p12",
    category: "accessories",
    cover: thumb("/imgHD/613fda30/20260705/cmp_i1783265265260_1445_0_0.jpg"),
    date: "2026-07-05",
    isNew: true,
    title: "👓🧣🧢🧤 时尚配饰套装",
    desc: "品名：时尚配饰套装\n包含：太阳镜+围巾+帽子+手套\n材质：优质材料\n包装：精美礼盒",
    price: "¥198",
    images: [
      big("/imgHD/613fda30/20260705/cmp_i1783265265260_1445_0_0.jpg")
    ]
  },
  {
    id: "p13",
    category: "jewelers",
    cover: thumb("/imgHD/fd74cd61/20260705/cmp_i1783238066897_7432_0_0.jpg"),
    date: "2026-07-05",
    isNew: true,
    title: "� Jewelers 珠宝首饰",
    desc: "品名：时尚珠宝首饰\n材质：925银镀金+锆石\n包装：精美首饰盒💕擦拭布",
    price: "¥228",
    images: [
      big("/imgHD/fd74cd61/20260705/cmp_i1783238066897_7432_0_0.jpg"),
      big("/imgHD/fd74cd61/20260705/cmp_i1783238061715_9300_0_1.jpg"),
      big("/imgHD/fd74cd61/20260705/cmp_i1783238066937_9138_0_2.jpg"),
      big("/imgHD/fd74cd61/20260705/cmp_i1783238061807_5294_0_3.jpg")
    ]
  },
  {
    id: "p14",
    category: "watches",
    cover: thumb("/img/4a920d55/20260622/a1782122509940_8144.jpg"),
    date: "2026-06-22",
    isNew: false,
    title: "⌚ Watches 时尚手表",
    desc: "品名：时尚石英手表\n材质：316L精钢表壳，蓝宝石镜面\n防水：30米生活防水\n包装：精美礼盒💕保修卡",
    price: "¥568",
    images: [
      big("/img/4a920d55/20260622/a1782122509940_8144.jpg"),
      big("/img/4a920d55/20260622/a1782122509716_5850.jpg"),
      big("/img/4a920d55/20260622/a1782122509768_4175.jpg"),
      big("/img/4a920d55/20260622/a1782122509849_0163.jpg"),
      big("/img/4a920d55/20260622/a1782123687930_4385.jpg"),
      big("/img/4a920d55/20260622/a1782123687929_6470.jpg"),
      big("/img/4a920d55/20260622/a1782123687926_7018.jpg"),
      big("/img/4a920d55/20260622/a1782123687931_8573.jpg")
    ]
  },
  {
    id: "p15",
    category: "watches",
    cover: thumb("/img/4a920d55/20260608/a1780916119494_5726.jpg"),
    date: "2026-06-08",
    isNew: false,
    title: "⌚ Watches 机械手表",
    desc: "品名：全自动机械手表\n材质：精钢表壳，真皮表带\n防水：50米\n包装：精美礼盒💕保修卡💕说明书",
    price: "¥768",
    images: [
      big("/img/4a920d55/20260608/a1780916119494_5726.jpg"),
      big("/img/4a920d55/20260608/a1780916119400_3816.jpg"),
      big("/img/4a920d55/20260608/a1780916119396_4215.jpg"),
      big("/img/4a920d55/20260608/a1780916119131_7783.jpg"),
      big("/img/4a920d55/20260609/a1780998860082_0377.jpg"),
      big("/img/4a920d55/20260608/a1780916862216_3002.jpg"),
      big("/img/4a920d55/20260608/a1780916861663_0282.jpg"),
      big("/img/4a920d55/20260608/a1780916861593_1441.jpg")
    ]
  },
  {
    id: "p16",
    category: "sneakers",
    cover: thumb("/img/4a920d55/20260323/a1774259251343_4181.jpg"),
    date: "2026-03-23",
    isNew: false,
    title: "� Sneakers 时尚运动鞋",
    desc: "品名：时尚运动鞋\n材质：飞织面料+橡胶大底，轻便透气\n尺码：36-45\n包装：原盒包装",
    price: "¥328",
    images: [
      big("/img/4a920d55/20260323/a1774259251343_4181.jpg"),
      big("/img/4a920d55/20260323/a1774259251114_0651.jpg"),
      big("/img/4a920d55/20260323/a1774259251150_3438.jpg"),
      big("/img/4a920d55/20260323/a1774259251280_7004.jpg"),
      big("/img/4a920d55/20260323/a1774259435899_0750.jpg"),
      big("/img/4a920d55/20260323/a1774259435803_0327.jpg"),
      big("/img/4a920d55/20260323/a1774259435938_6665.jpg"),
      big("/img/4a920d55/20260323/a1774259436018_4605.jpg"),
      big("/img/4a920d55/20260323/a1774259548230_0861.jpg"),
      big("/img/4a920d55/20260323/a1774259548229_1688.jpg"),
      big("/img/4a920d55/20260323/a1774259548292_4646.jpg")
    ]
  },
  {
    id: "p17",
    category: "mens-shoes",
    cover: thumb("/img/854f59c2/20231019/i1697645659_809_0.jpg"),
    date: "2026-06-20",
    isNew: false,
    title: "👞 Men's shoes 男士商务皮鞋",
    desc: "品名：男士商务皮鞋\n材质：头层牛皮，手工制作，舒适耐穿\n尺码：39-44\n包装：原盒包装",
    price: "¥298",
    images: [
      thumb("/img/854f59c2/20231019/i1697645659_809_0.jpg")
    ]
  },
  {
    id: "p18",
    category: "wallets",
    cover: thumb("/20230630/i1688099192_1767_0.jpg"),
    date: "2026-06-15",
    isNew: false,
    title: "👛 Wallets 真皮长钱包",
    desc: "品名：真皮长钱包\n材质：头层牛皮，精细做工\n包装：专柜礼盒💕防尘袋",
    price: "¥198",
    images: [
      thumb("/20230630/i1688099192_1767_0.jpg")
    ]
  },
  {
    id: "p19",
    category: "bags-top",
    cover: thumb("/img/d9cd8092/20260519/i1779174854770_3145_0_0.jpg"),
    date: "2026-05-19",
    isNew: false,
    title: "Bag 👜 top quality 顶级品质包",
    desc: "品名：顶级品质女士手提包\n材质：进口真皮，五金配件✨\n包装：专柜全套包装",
    price: "¥880",
    images: [
      thumb("/img/d9cd8092/20260519/i1779174854770_3145_0_0.jpg")
    ]
  },
  {
    id: "p20",
    category: "women-shoes",
    cover: thumb("/img/ca05ca4b/20260511/i1778499964718_84_0_1.jpg"),
    date: "2026-05-11",
    isNew: false,
    title: "� Women's shoes 女士高跟鞋",
    desc: "品名：女士时尚高跟鞋\n材质：优质PU+真皮内里\n尺码：35-40\n包装：原盒包装",
    price: "¥258",
    images: [
      thumb("/img/ca05ca4b/20260511/i1778499964718_84_0_1.jpg")
    ]
  },
  {
    id: "p21",
    category: "sneakers",
    cover: thumb("/20260123/i1769149397_6069_0.jpg"),
    date: "2026-06-28",
    isNew: true,
    title: "👟 Sneakers 休闲板鞋",
    desc: "品名：时尚休闲板鞋\n材质：真皮+橡胶大底\n尺码：36-45\n包装：原盒包装",
    price: "¥328",
    images: [
      thumb("/20260123/i1769149397_6069_0.jpg")
    ]
  },
  {
    id: "p22",
    category: "perfumes",
    cover: thumb("/img/2aeb7024/20260601/i1780298600_3765_0.jpg"),
    date: "2026-06-01",
    isNew: false,
    title: "💄 Perfumes 品牌香水",
    desc: "品名：品牌香水\n规格：100ml\n留香时间：8-12小时\n包装：专柜礼盒装",
    price: "¥368",
    images: [
      thumb("/img/2aeb7024/20260601/i1780298600_3765_0.jpg")
    ]
  },
  {
    id: "p23",
    category: "men-bags",
    cover: thumb("/imgHD/126da278/20260203/cmp_i1770066941028_8267_0_0.jpg"),
    date: "2026-06-10",
    isNew: false,
    title: "男包 Men's bags 男士公文包",
    desc: "品名：男士商务公文包\n材质：头层牛皮，大容量设计\n包装：防尘袋💕原盒",
    price: "¥498",
    images: [
      thumb("/imgHD/126da278/20260203/cmp_i1770066941028_8267_0_0.jpg")
    ]
  },
  {
    id: "p24",
    category: "men-clothes",
    cover: thumb("/imgHD/55ce2c33/20260527/cmp_i1779882674446_3028_0_0.jpg"),
    date: "2026-05-27",
    isNew: false,
    title: "� Men's clothes 男装衬衫",
    desc: "品名：男士商务衬衫\n材质：棉麻混纺，透气舒适\n尺码：M-3XL\n包装：原包装",
    price: "¥168",
    images: [
      thumb("/imgHD/55ce2c33/20260527/cmp_i1779882674446_3028_0_0.jpg")
    ]
  },
  {
    id: "p25",
    category: "women-wallets",
    cover: thumb("/img/93c35388/20251212/i1765518098037_8271_0_0.jpg"),
    date: "2026-06-18",
    isNew: false,
    title: "女士钱包手包",
    desc: "品名：女士手拿钱包\n材质：真皮面料，五金配件\n包装：专柜礼盒💕防尘袋",
    price: "¥218",
    images: [
      thumb("/img/93c35388/20251212/i1765518098037_8271_0_0.jpg")
    ]
  },
  {
    id: "p26",
    category: "women-shoes-cheap",
    cover: thumb("/img/4eaa8593/20260706/i1783309194220_6629_0_0.jpg"),
    date: "2026-07-06",
    isNew: true,
    title: "🩴 Women's shoes 平价凉拖鞋",
    desc: "品名：平价凉拖鞋\n材质：EVA+橡胶底\n尺码：35-40\n包装：原包装",
    price: "¥88",
    images: [
      thumb("/img/4eaa8593/20260706/i1783309194220_6629_0_0.jpg")
    ]
  },
  {
    id: "p27",
    category: "bags-hq",
    cover: thumb("/img/95ee932e/20260706/i1783275831170_5313_0_0.jpg"),
    date: "2026-07-06",
    isNew: true,
    title: "💼 High quality bags 高品质包",
    desc: "品名：高品质商务包\n材质：进口真皮，手工制作\n包装：专柜全套礼盒💕防尘袋💕手提袋",
    price: "¥1180",
    images: [
      thumb("/img/95ee932e/20260706/i1783275831170_5313_0_0.jpg")
    ]
  },
  {
    id: "p28",
    category: "watches",
    cover: thumb("/img/97fb8963/20260705/i1783265702815_4478_0_0.jpg"),
    date: "2026-07-05",
    isNew: true,
    title: "⌚ Watches 智能手表",
    desc: "品名：时尚智能手表\n功能：心率监测+运动记录+消息提醒\n续航：7天\n包装：精美礼盒💕充电线💕说明书",
    price: "¥668",
    images: [
      thumb("/img/97fb8963/20260705/i1783265702815_4478_0_0.jpg")
    ]
  },
  {
    id: "p29",
    category: "jewelers",
    cover: thumb("/img/af098578/20260705/i1783246625929_7696_0_0.jpg"),
    date: "2026-07-05",
    isNew: true,
    title: "💍 Jewelers 项链首饰",
    desc: "品名：时尚项链\n材质：925银镀金+珍珠\n包装：精美首饰盒💕擦拭布",
    price: "¥258",
    images: [
      thumb("/img/af098578/20260705/i1783246625929_7696_0_0.jpg")
    ]
  }
];

// 工具函数
function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}

function getCategoryById(id) {
  return CATEGORIES.find(c => c.id === id);
}

function getProductsByCategory(catId) {
  if (!catId || catId === "all") return PRODUCTS;
  return PRODUCTS.filter(p => p.category === catId);
}

function getNewProducts() {
  return PRODUCTS.filter(p => p.isNew);
}

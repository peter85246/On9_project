// Mock商品數據
export const mockProducts = [
  {
    id: 1,
    name: '簡約純棉T恤',
    nameEn: 'Simple Cotton T-Shirt',
    category: 'tops',
    price: 890,
    originalPrice: 1200,
    discount: 26,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800'
    ],
    description: '採用100%純棉材質，柔軟舒適，適合日常穿搭。',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['黑色', '白色', '灰色', '米色'],
    isNew: true,
    isFavorite: false,
    stock: 50
  },
  {
    id: 2,
    name: '高腰寬褲',
    nameEn: 'High-Waist Wide Pants',
    category: 'bottoms',
    price: 1490,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400',
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800',
      'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=800'
    ],
    description: '高腰設計修飾身形，舒適寬鬆，適合各種場合。',
    sizes: ['S', 'M', 'L'],
    colors: ['黑色', '卡其', '深藍'],
    isNew: false,
    isFavorite: false,
    stock: 30
  },
  {
    id: 3,
    name: '針織連身裙',
    nameEn: 'Knit Dress',
    category: 'dresses',
    price: 2290,
    originalPrice: 2890,
    discount: 21,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800'
    ],
    description: '溫暖針織材質，優雅剪裁，展現女性魅力。',
    sizes: ['S', 'M', 'L'],
    colors: ['黑色', '駝色', '酒紅'],
    isNew: true,
    isFavorite: false,
    stock: 25
  },
  {
    id: 4,
    name: '羊毛大衣',
    nameEn: 'Wool Coat',
    category: 'outerwear',
    price: 4590,
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400',
    images: [
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800'
    ],
    description: '經典大衣設計，保暖又時尚，冬季必備單品。',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['黑色', '駝色', '灰色'],
    isNew: false,
    isFavorite: false,
    stock: 20
  },
  {
    id: 5,
    name: '皮革托特包',
    nameEn: 'Leather Tote Bag',
    category: 'accessories',
    price: 1890,
    originalPrice: 2490,
    discount: 24,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800'
    ],
    description: '真皮材質，大容量設計，實用又時尚。',
    sizes: ['ONE SIZE'],
    colors: ['黑色', '棕色', '米色'],
    isNew: true,
    isFavorite: false,
    stock: 15
  },
  {
    id: 6,
    name: '條紋襯衫',
    nameEn: 'Striped Shirt',
    category: 'tops',
    price: 1290,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800'
    ],
    description: '經典條紋設計，百搭不敗款。',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['藍白條紋', '黑白條紋'],
    isNew: false,
    isFavorite: false,
    stock: 40
  },
  {
    id: 7,
    name: '牛仔短褲',
    nameEn: 'Denim Shorts',
    category: 'bottoms',
    price: 990,
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400',
    images: [
      'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800'
    ],
    description: '夏日必備單品，舒適透氣。',
    sizes: ['S', 'M', 'L'],
    colors: ['淺藍', '深藍', '黑色'],
    isNew: false,
    isFavorite: false,
    stock: 35
  },
  {
    id: 8,
    name: '花卉洋裝',
    nameEn: 'Floral Dress',
    category: 'dresses',
    price: 1990,
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400',
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800'
    ],
    description: '浪漫花卉印花，展現優雅氣質。',
    sizes: ['S', 'M', 'L'],
    colors: ['粉色花卉', '藍色花卉'],
    isNew: true,
    isFavorite: false,
    stock: 28
  }
];

// 輪播Banner數據
export const mockBanners = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1400&h=600&fit=crop',
    title: '2026秋冬新品',
    subtitle: '溫暖上市',
    link: '/products?filter=new'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1400&h=600&fit=crop',
    title: '限時優惠',
    subtitle: '全館滿千折百',
    link: '/products?filter=sale'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400&h=600&fit=crop',
    title: '會員專屬',
    subtitle: '註冊享好禮',
    link: '/register'
  }
];

// FAQ數據
export const mockFAQs = [
  {
    id: 1,
    category: 'order',
    question: '如何下訂單？',
    questionEn: 'How to place an order?',
    answer: '選擇喜歡的商品加入購物車，填寫配送資訊，選擇付款方式即可完成訂購。'
  },
  {
    id: 2,
    category: 'shipping',
    question: '運送需要多久時間？',
    questionEn: 'How long does shipping take?',
    answer: '一般宅配約3-5個工作天，超商取貨約2-4個工作天。'
  },
  {
    id: 3,
    category: 'return',
    question: '可以退換貨嗎？',
    questionEn: 'Can I return or exchange?',
    answer: '商品收到7天內，保持完整包裝及吊牌，可辦理退換貨。'
  },
  {
    id: 4,
    category: 'payment',
    question: '有哪些付款方式？',
    questionEn: 'What payment methods are available?',
    answer: '支援信用卡、ATM轉帳、超商代碼、貨到付款等多種付款方式。'
  }
];

export default {
  mockProducts,
  mockBanners,
  mockFAQs
};

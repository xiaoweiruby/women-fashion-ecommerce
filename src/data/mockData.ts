import { Product, Banner, Category, Review } from '@/types';

// 模拟商品数据
export const mockProducts: Product[] = [
  {
    id: '1',
    name: '优雅蕾丝连衣裙',
    price: 299,
    originalPrice: 399,
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20lace%20dress%20white%20feminine%20fashion%20photography%20studio%20lighting&image_size=square_hd',
    images: [
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20lace%20dress%20white%20feminine%20fashion%20photography%20studio%20lighting&image_size=square_hd',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20lace%20dress%20white%20back%20view%20fashion%20photography&image_size=square_hd',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20lace%20dress%20white%20detail%20close%20up%20fashion%20photography&image_size=square_hd'
    ],
    category: '连衣裙',
    description: '精致蕾丝工艺，优雅女性气质，适合多种场合穿着。',
    rating: 4.8,
    reviewCount: 156,
    reviews: 156,
    inStock: true,
    stock: 25,
    isNew: true,
    isHot: false,
    colors: [
      { id: 'white', name: '白色', hex: '#FFFFFF' },
      { id: 'black', name: '黑色', hex: '#000000' },
      { id: 'pink', name: '粉色', hex: '#FFB6C1' }
    ],
    sizes: [
      { id: 'xs', name: 'XS' },
      { id: 's', name: 'S' },
      { id: 'm', name: 'M' },
      { id: 'l', name: 'L' }
    ],
    tags: ['蕾丝', '优雅', '连衣裙'],
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    name: '时尚牛仔裤',
    price: 199,
    originalPrice: 259,
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=stylish%20blue%20jeans%20woman%20fashion%20denim%20casual%20style&image_size=square_hd',
    images: [
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=stylish%20blue%20jeans%20woman%20fashion%20denim%20casual%20style&image_size=square_hd',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=blue%20jeans%20detail%20denim%20texture%20fashion%20photography&image_size=square_hd'
    ],
    category: '下装',
    description: '经典牛仔面料，修身剪裁，展现完美身材曲线。',
    rating: 4.6,
    reviewCount: 89,
    reviews: 89,
    inStock: true,
    stock: 18,
    isNew: false,
    isHot: true,
    colors: [
      { id: 'blue', name: '蓝色', hex: '#4169E1' },
      { id: 'black', name: '黑色', hex: '#000000' }
    ],
    sizes: [
      { id: 'xs', name: 'XS' },
      { id: 's', name: 'S' },
      { id: 'm', name: 'M' },
      { id: 'l', name: 'L' }
    ],
    tags: ['牛仔', '修身', '百搭'],
    createdAt: '2024-01-10T14:30:00Z'
  },
  {
    id: '3',
    name: '舒适针织衫',
    price: 159,
    originalPrice: 199,
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=cozy%20knit%20sweater%20woman%20fashion%20soft%20comfortable%20style&image_size=square_hd',
    images: [
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=cozy%20knit%20sweater%20woman%20fashion%20soft%20comfortable%20style&image_size=square_hd',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=knit%20sweater%20detail%20texture%20cozy%20fashion%20photography&image_size=square_hd'
    ],
    category: '上衣',
    description: '柔软针织面料，舒适保暖，休闲百搭单品。',
    rating: 4.4,
    reviewCount: 67,
    reviews: 67,
    inStock: true,
    stock: 32,
    isNew: true,
    isHot: false,
    colors: [
      { id: 'beige', name: '米色', hex: '#F5F5DC' },
      { id: 'gray', name: '灰色', hex: '#808080' },
      { id: 'pink', name: '粉色', hex: '#FFB6C1' }
    ],
    sizes: [
      { id: 'xs', name: 'XS' },
      { id: 's', name: 'S' },
      { id: 'm', name: 'M' },
      { id: 'l', name: 'L' }
    ],
    tags: ['针织', '舒适', '保暖'],
    createdAt: '2024-01-20T09:15:00Z'
  },
  {
    id: '4',
    name: '精致丝巾',
    price: 89,
    originalPrice: 129,
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20silk%20scarf%20fashion%20accessory%20luxury%20style&image_size=square_hd',
    images: [
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20silk%20scarf%20fashion%20accessory%20luxury%20style&image_size=square_hd',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=silk%20scarf%20detail%20pattern%20luxury%20fashion%20photography&image_size=square_hd'
    ],
    category: '配饰',
    description: '100%真丝材质，精美印花图案，提升整体造型品味。',
    rating: 4.7,
    reviewCount: 67,
    reviews: 43,
    inStock: true,
    stock: 15,
    isNew: false,
    isHot: true,
    colors: [
      { id: 'floral', name: '花卉图案', hex: '#FFE4E1' },
      { id: 'geometric', name: '几何图案', hex: '#E6E6FA' }
    ],
    sizes: [
      { id: 'onesize', name: '均码' }
    ],
    tags: ['丝巾', '配饰', '精致'],
    createdAt: '2024-01-05T16:20:00Z'
  }
];

// 模拟轮播图数据
export const mockBanners: Banner[] = [
  {
    id: '1',
    title: '春季新品上市',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=spring%20fashion%20collection%20banner%20minimalist%20elegant%20women%20clothing&image_size=landscape_16_9',
    link: '/products?category=new',
    isActive: true
  },
  {
    id: '2',
    title: '经典黑白系列',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=black%20white%20fashion%20collection%20banner%20minimalist%20elegant%20style&image_size=landscape_16_9',
    link: '/products?color=black,white',
    isActive: true
  },
  {
    id: '3',
    title: '限时特惠',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20sale%20banner%20elegant%20minimalist%20women%20clothing%20discount&image_size=landscape_16_9',
    link: '/products?sale=true',
    isActive: true
  }
];

// 模拟商品分类数据
export const mockCategories: Category[] = [
  {
    id: 'shirts',
    name: '衬衫',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20shirt%20category%20icon%20minimalist%20fashion&image_size=square'
  },
  {
    id: 'dresses',
    name: '连衣裙',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20dress%20category%20icon%20minimalist%20fashion&image_size=square'
  },
  {
    id: 'sweaters',
    name: '毛衣',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=cozy%20sweater%20category%20icon%20minimalist%20fashion&image_size=square'
  },
  {
    id: 'coats',
    name: '外套',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20coat%20category%20icon%20minimalist%20fashion&image_size=square'
  },
  {
    id: 'pants',
    name: '裤装',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20pants%20category%20icon%20minimalist%20fashion&image_size=square'
  }
];

// 模拟商品评价数据
export const mockReviews: Review[] = [
  {
    id: '1',
    userId: 'user1',
    productId: '1',
    rating: 5,
    content: '质量很好，面料舒适，版型也很合身，非常满意！',
    createdAt: '2024-01-25T10:30:00Z',
    user: {
      name: '小美',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=woman%20avatar%20profile%20minimalist%20style&image_size=square'
    }
  },
  {
    id: '2',
    userId: 'user2',
    productId: '1',
    rating: 4,
    content: '衬衫很漂亮，就是尺码稍微偏大一点，整体还是很满意的。',
    createdAt: '2024-01-23T14:20:00Z',
    user: {
      name: '时尚达人',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=woman%20avatar%20profile%20fashionable%20minimalist&image_size=square'
    }
  },
  {
    id: '3',
    userId: 'user3',
    productId: '2',
    rating: 5,
    content: '这条裙子太美了！穿上很显身材，面料也很有质感，强烈推荐！',
    createdAt: '2024-01-22T16:45:00Z',
    user: {
      name: '优雅女士',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20woman%20avatar%20profile%20minimalist&image_size=square'
    }
  }
];

// 获取新品推荐
export const getNewProducts = (limit?: number) => {
  const newProducts = mockProducts.filter(product => product.isNew);
  return limit ? newProducts.slice(0, limit) : newProducts;
};

// 获取热销商品
export const getHotProducts = (limit?: number) => {
  const hotProducts = mockProducts.filter(product => product.isHot);
  return limit ? hotProducts.slice(0, limit) : hotProducts;
};

// 根据分类获取商品
export const getProductsByCategory = (categoryId: string): Product[] => {
  return mockProducts.filter(product => product.category === categoryId);
};

// 根据ID获取商品
export const getProductById = (id: string): Product | undefined => {
  return mockProducts.find(product => product.id === id);
};

// 获取商品评价
export const getProductReviews = (productId: string): Review[] => {
  return mockReviews.filter(review => review.productId === productId);
};
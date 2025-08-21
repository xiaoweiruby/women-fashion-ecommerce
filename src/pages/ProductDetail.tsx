import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, Star, ShoppingCart, Minus, Plus, ArrowLeft, Share2, Truck, Shield, RotateCcw } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { mockProducts } from '../data/mockData';
import { Product } from '../types';
import ProductGrid from '../components/ProductGrid';

/**
 * 商品详情页面组件
 * 展示商品的详细信息，包括图片、价格、规格选择、购买操作等
 */
const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCartStore();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'details' | 'reviews'>('description');

  // 获取商品数据
  useEffect(() => {
    if (id) {
      const foundProduct = mockProducts.find(p => p.id === id);
      if (foundProduct) {
        setProduct(foundProduct);
        // 设置默认选择
        if (foundProduct.sizes.length > 0) {
          setSelectedSize(foundProduct.sizes[0].name);
        }
        if (foundProduct.colors.length > 0) {
          setSelectedColor(foundProduct.colors[0].name);
        }
      }
    }
  }, [id]);

  // 处理添加到购物车
  const handleAddToCart = () => {
    if (!product || !selectedSize || !selectedColor) return;
    
    addItem(product, quantity, selectedSize, selectedColor);
    
    // 可以添加成功提示
    alert('商品已添加到购物车！');
  };

  // 处理数量变化
  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= (product?.stock || 0)) {
      setQuantity(newQuantity);
    }
  };

  // 获取推荐商品
  const getRecommendedProducts = () => {
    if (!product) return [];
    return mockProducts
      .filter(p => p.id !== product.id && p.category === product.category)
      .slice(0, 4);
  };

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* 返回按钮 */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-100 px-4 py-3">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          返回
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* 商品图片区域 */}
          <div className="space-y-4">
            {/* 主图 */}
            <div className="aspect-square bg-gray-50 rounded-lg overflow-hidden">
              <img
                src={product.images[selectedImageIndex]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* 缩略图 */}
            {product.images.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto pb-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImageIndex === index
                        ? 'border-gray-900'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 商品信息区域 */}
          <div className="space-y-6">
            {/* 商品基本信息 */}
            <div>
              <div className="flex items-start justify-between mb-2">
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">
                  {product.name}
                </h1>
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`p-2 rounded-full transition-colors ${
                    isFavorite
                      ? 'text-red-500 bg-red-50'
                      : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                  }`}
                >
                  <Heart className={`w-6 h-6 ${isFavorite ? 'fill-current' : ''}`} />
                </button>
              </div>
              
              <p className="text-gray-600 mb-4">{product.description}</p>
              
              {/* 评分 */}
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  {product.rating} ({product.reviews || 0} 评价)
                </span>
              </div>
              
              {/* 价格 */}
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-bold text-gray-900">
                  ¥{product.price.toFixed(2)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-lg text-gray-500 line-through">
                    ¥{product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            {/* 颜色选择 */}
            {product.colors.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">
                  颜色: {selectedColor}
                </h3>
                <div className="flex space-x-2">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${
                        selectedColor === color.name
                          ? 'border-gray-900 scale-110'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* 尺码选择 */}
            {product.sizes.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">尺码</h3>
                <div className="grid grid-cols-4 gap-2">
                  {product.sizes.map((size) => (
                      <button
                        key={size.id}
                        onClick={() => setSelectedSize(size.name)}
                        className={`px-4 py-2 border rounded-lg font-medium transition-colors duration-200 ${
                          selectedSize === size.name
                            ? 'border-gray-900 bg-gray-900 text-white'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        {size.name}
                      </button>
                    ))}
                </div>
              </div>
            )}

            {/* 数量选择 */}
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">数量</h3>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-lg font-medium w-12 text-center">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= product.stock}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <span className="text-sm text-gray-500 ml-4">
                  库存: {product.stock} 件
                </span>
              </div>
            </div>

            {/* 购买按钮 */}
            <div className="space-y-3">
              <button
                onClick={handleAddToCart}
                disabled={!selectedSize || !selectedColor || product.stock === 0}
                className="w-full bg-gray-900 text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>加入购物车</span>
              </button>
              
              <button className="w-full border border-gray-300 text-gray-900 py-3 px-6 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2">
                <Share2 className="w-5 h-5" />
                <span>分享商品</span>
              </button>
            </div>

            {/* 服务保障 */}
            <div className="border-t border-gray-200 pt-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <Truck className="w-5 h-5" />
                  <span>免费配送，预计3-5个工作日送达</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <Shield className="w-5 h-5" />
                  <span>正品保证，支持专柜验货</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <RotateCcw className="w-5 h-5" />
                  <span>7天无理由退换货</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 商品详情标签页 */}
        <div className="mt-16">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8">
              {[
                { key: 'description', label: '商品描述' },
                { key: 'details', label: '规格参数' },
                { key: 'reviews', label: '用户评价' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.key
                      ? 'border-gray-900 text-gray-900'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
          
          <div className="py-8">
            {activeTab === 'description' && (
              <div className="prose max-w-none">
                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
                <div className="mt-6 space-y-4">
                  <h4 className="font-medium text-gray-900">产品特色</h4>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>精选优质面料，舒适透气</li>
                    <li>经典设计，百搭时尚</li>
                    <li>精工细作，品质保证</li>
                    <li>多种颜色可选，满足不同需求</li>
                  </ul>
                </div>
              </div>
            )}
            
            {activeTab === 'details' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-medium text-gray-900 mb-4">基本信息</h4>
                  <dl className="space-y-2">
                    <div className="flex justify-between">
                      <dt className="text-gray-600">商品编号:</dt>
                      <dd className="text-gray-900">{product.id}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-600">商品分类:</dt>
                      <dd className="text-gray-900">{product.category}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-600">可选尺码:</dt>
                      <dd className="text-gray-900">{product.sizes.join(', ')}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-600">可选颜色:</dt>
                      <dd className="text-gray-900">{product.colors.map(c => c.name).join(', ')}</dd>
                    </div>
                  </dl>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-4">护理说明</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• 机洗，水温不超过30°C</li>
                    <li>• 不可漂白</li>
                    <li>• 低温熨烫</li>
                    <li>• 不可干洗</li>
                    <li>• 悬挂晾干</li>
                  </ul>
                </div>
              </div>
            )}
            
            {activeTab === 'reviews' && (
              <div className="text-center py-12">
                <p className="text-gray-500">暂无用户评价</p>
                <p className="text-sm text-gray-400 mt-2">成为第一个评价此商品的用户</p>
              </div>
            )}
          </div>
        </div>

        {/* 推荐商品 */}
        <div className="mt-16">
          <ProductGrid
            title="相关推荐"
            subtitle="您可能还喜欢这些商品"
            products={getRecommendedProducts()}
            showViewAll
            viewAllLink={`/products?category=${product.category}`}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
import React from 'react';
import { Link } from 'react-router-dom';
import BannerComponent from '../components/Banner';
import ProductGrid from '../components/ProductGrid';
import { getNewProducts, getHotProducts } from '../data/mockData';

/**
 * 首页组件
 * 包含轮播图、新品推荐、热销商品等模块
 */
const Home: React.FC = () => {
  // 获取新品和热销商品数据
  const newProducts = getNewProducts(8);
  const hotProducts = getHotProducts(8);

  /**
   * 处理查看全部新品
   */
  const handleViewAllNew = () => {
    // TODO: 导航到新品页面
    console.log('查看全部新品');
  };

  /**
   * 处理查看全部热销商品
   */
  const handleViewAllHot = () => {
    // TODO: 导航到热销商品页面
    console.log('查看全部热销商品');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* 轮播图 */}
      <BannerComponent />

      {/* 主要内容区域 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 新品推荐 */}
        <ProductGrid
          products={newProducts}
          title="新品推荐"
          subtitle="发现最新的时尚单品，引领潮流趋势"
          showViewAll={true}
          viewAllLink="/products?sortBy=newest"
          className="py-12 md:py-16"
        />

        {/* 分隔线 */}
        <div className="border-t border-gray-100 my-8 md:my-12"></div>

        {/* 热销商品 */}
        <ProductGrid
          products={hotProducts}
          title="热销商品"
          subtitle="精选人气单品，品质与时尚并存"
          showViewAll={true}
          viewAllLink="/products?sortBy=popular"
          className="pb-12 md:pb-16"
        />

        {/* 品牌故事/特色介绍 */}
        <section className="py-12 md:py-16 border-t border-gray-100">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                品质与时尚的完美结合
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                我们致力于为现代女性提供高品质的时尚服装，每一件单品都经过精心设计和严格筛选，
                确保在追求美丽的同时，也能享受到舒适的穿着体验。
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
                  <span className="text-gray-700">精选面料</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
                  <span className="text-gray-700">匠心工艺</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
                  <span className="text-gray-700">时尚设计</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
                  <span className="text-gray-700">舒适体验</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20fashion%20studio%20with%20modern%20minimalist%20design%2C%20soft%20lighting%2C%20clean%20white%20background%2C%20professional%20photography&image_size=landscape_4_3"
                alt="品牌故事"
                className="w-full h-64 md:h-80 object-cover rounded-lg shadow-sm"
              />
            </div>
          </div>
        </section>

        {/* 服务特色 */}
        <section className="py-12 md:py-16 border-t border-gray-100">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              贴心服务
            </h2>
            <p className="text-gray-600">
              为您提供全方位的购物体验
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">免费配送</h3>
              <p className="text-sm text-gray-600">满99元免费配送，快速到达</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">7天退换</h3>
              <p className="text-sm text-gray-600">不满意可退换，购物无忧</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">专业客服</h3>
              <p className="text-sm text-gray-600">24小时在线客服，随时为您服务</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
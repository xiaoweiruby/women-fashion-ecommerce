import React, { useState, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Grid, List, Search } from 'lucide-react';
import ProductFilter, { FilterState } from '../components/ProductFilter';
import ProductCard from '../components/ProductCard';
import { mockProducts, mockCategories } from '../data/mockData';
import { Product } from '../types';

/**
 * 商品列表页面
 * 展示所有商品，支持筛选、搜索和排序功能
 */
const Products: React.FC = () => {
  const { category } = useParams<{ category?: string }>();
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    category: '',
    priceRange: [0, 2000],
    sizes: [],
    colors: [],
    sortBy: 'default'
  });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  /**
   * 根据URL参数获取分类信息
   */
  const currentCategory = useMemo(() => {
    if (!category) return null;
    return mockCategories.find(cat => cat.id === category);
  }, [category]);

  /**
   * 获取页面标题
   */
  const pageTitle = useMemo(() => {
    if (currentCategory) {
      return currentCategory.name;
    }
    return '所有商品';
  }, [currentCategory]);

  /**
   * 获取页面描述
   */
  const pageDescription = useMemo(() => {
    if (currentCategory) {
      return `发现精选${currentCategory.name}商品`;
    }
    return '发现您喜爱的时尚单品';
  }, [currentCategory]);

  /**
   * 根据筛选条件和搜索关键词过滤商品
   */
  const filteredProducts = useMemo(() => {
    let filtered = [...mockProducts];

    // 搜索过滤
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      );
    }

    // 分类过滤 - 优先使用URL参数中的分类
    const categoryToFilter = category || filters.category;
    if (categoryToFilter) {
      filtered = filtered.filter(product => product.category === categoryToFilter);
    }

    // 价格过滤
    filtered = filtered.filter(product => 
      product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
    );

    // 尺码过滤
    if (filters.sizes.length > 0) {
      filtered = filtered.filter(product => 
        product.sizes.some(size => filters.sizes.includes(size.name))
      );
    }

    // 颜色过滤
    if (filters.colors.length > 0) {
      filtered = filtered.filter(product => 
        product.colors.some(color => filters.colors.includes(color.id))
      );
    }

    // 排序
    switch (filters.sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // 默认排序：新品优先，然后按热销
        filtered.sort((a, b) => {
          if (a.isNew && !b.isNew) return -1;
          if (!a.isNew && b.isNew) return 1;
          if (a.isHot && !b.isHot) return -1;
          if (!a.isHot && b.isHot) return 1;
          return 0;
        });
    }

    return filtered;
  }, [searchQuery, filters]);

  /**
   * 分页处理
   */
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  /**
   * 处理筛选条件变化
   */
  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setCurrentPage(1); // 重置到第一页
  };

  /**
   * 处理搜索
   */
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1); // 重置到第一页
  };

  /**
   * 切换筛选面板
   */
  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };

  /**
   * 生成页码数组
   */
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      const start = Math.max(1, currentPage - 2);
      const end = Math.min(totalPages, start + maxVisiblePages - 1);
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
    }
    
    return pages;
  };

  // 当筛选条件变化时重置页码
  useEffect(() => {
    setCurrentPage(1);
  }, [filters, searchQuery]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 页面标题 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{pageTitle}</h1>
          <p className="text-gray-600">{pageDescription}</p>
          {currentCategory && (
            <div className="mt-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                {currentCategory.name}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* 筛选侧边栏 */}
          <div className="lg:w-64 flex-shrink-0">
            <ProductFilter
              onFilterChange={handleFilterChange}
              isOpen={isFilterOpen}
              onToggle={toggleFilter}
            />
          </div>

          {/* 主内容区域 */}
          <div className="flex-1">
            {/* 搜索和工具栏 */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                {/* 搜索框 */}
                <form onSubmit={handleSearch} className="flex-1 max-w-md">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="搜索商品..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </form>

                {/* 工具栏 */}
                <div className="flex items-center gap-4">
                  {/* 结果统计 */}
                  <span className="text-sm text-gray-600">
                    共 {filteredProducts.length} 件商品
                  </span>

                  {/* 视图切换 */}
                  <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 transition-colors duration-200 ${
                        viewMode === 'grid'
                          ? 'bg-gray-900 text-white'
                          : 'bg-white text-gray-600 hover:bg-gray-50'
                      }`}
                      aria-label="网格视图"
                    >
                      <Grid className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 transition-colors duration-200 ${
                        viewMode === 'list'
                          ? 'bg-gray-900 text-white'
                          : 'bg-white text-gray-600 hover:bg-gray-50'
                      }`}
                      aria-label="列表视图"
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 商品列表 */}
            {paginatedProducts.length === 0 ? (
              /* 空状态 */
              <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">未找到相关商品</h3>
                <p className="text-gray-500 mb-6">
                  {searchQuery ? `没有找到包含 "${searchQuery}" 的商品` : '当前筛选条件下没有商品'}
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setFilters({
                      category: '',
                      priceRange: [0, 2000],
                      sizes: [],
                      colors: [],
                      sortBy: 'default'
                    });
                  }}
                  className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
                >
                  清除筛选条件
                </button>
              </div>
            ) : (
              <>
                {/* 商品网格/列表 */}
                <div className={`
                  ${viewMode === 'grid' 
                    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' 
                    : 'space-y-4'
                  }
                `}>
                  {paginatedProducts.map((product) => (
                    <div key={product.id} className={viewMode === 'list' ? 'bg-white rounded-lg shadow-sm' : ''}>
                      <ProductCard 
                        product={product} 
                        layout={viewMode}
                      />
                    </div>
                  ))}
                </div>

                {/* 分页 */}
                {totalPages > 1 && (
                  <div className="mt-12 flex justify-center">
                    <nav className="flex items-center gap-2">
                      {/* 上一页 */}
                      <button
                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                        className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                      >
                        上一页
                      </button>

                      {/* 页码 */}
                      {getPageNumbers().map((pageNum) => (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`
                            px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200
                            ${pageNum === currentPage
                              ? 'bg-gray-900 text-white'
                              : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                            }
                          `}
                        >
                          {pageNum}
                        </button>
                      ))}

                      {/* 下一页 */}
                      <button
                        onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                        disabled={currentPage === totalPages}
                        className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                      >
                        下一页
                      </button>
                    </nav>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
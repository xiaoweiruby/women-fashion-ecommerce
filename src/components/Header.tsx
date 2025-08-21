import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, X, Heart, LogOut } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useUIStore } from '../store/uiStore';
import { useUserStore } from '../store/userStore';

/**
 * 网站头部导航组件
 * 包含logo、导航菜单、搜索框、用户登录和购物车功能
 */
export default function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const { getTotalItems } = useCartStore();
  const { toggleCart } = useUIStore();
  const { isAuthenticated, user } = useUserStore();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState<any>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  
  const totalItems = getTotalItems();

  /**
   * 检查登录状态
   */
  useEffect(() => {
    const checkLoginStatus = () => {
      const loginStatus = localStorage.getItem('isLoggedIn');
      const userData = localStorage.getItem('user');
      
      if (loginStatus === 'true' && userData) {
        setIsLoggedIn(true);
        setUserData(JSON.parse(userData));
      } else {
        setIsLoggedIn(false);
        setUserData(null);
      }
    };
    
    checkLoginStatus();
    
    // 监听storage变化
    window.addEventListener('storage', checkLoginStatus);
    
    return () => {
      window.removeEventListener('storage', checkLoginStatus);
    };
  }, []);

  /**
   * 处理搜索提交
   * @param e 表单事件
   */
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // TODO: 实现搜索功能
      console.log('搜索:', searchQuery);
    }
  };

  /**
   * 处理登出
   */
  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setUserData(null);
    navigate('/');
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center">
          <Link to="/" className="text-2xl font-bold text-gray-900 hover:text-gray-700 transition-colors duration-200">
            FASHION
          </Link>
        </div>

          {/* 导航菜单 */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200">
              首页
            </Link>
            <Link to="/products" className="text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200">
              全部商品
            </Link>
            <Link to="/products/dress" className="text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200">
              连衣裙
            </Link>
            <Link to="/products/top" className="text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200">
              上衣
            </Link>
            <Link to="/products/bottom" className="text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200">
              下装
            </Link>
            <Link to="/products/accessories" className="text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200">
              配饰
            </Link>
          </nav>

          {/* 搜索框 */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <form onSubmit={handleSearchSubmit} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  placeholder="搜索商品..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent text-sm"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              </div>
            </form>
          </div>

          {/* 右侧功能区 */}
          <div className="flex items-center space-x-4">
            {/* 用户登录/头像 */}
            <div className="hidden md:block">
              {isLoggedIn && userData ? (
                <div className="relative group">
                  <button className="flex items-center space-x-2 p-2 text-gray-600 hover:text-gray-900 transition-colors">
                    <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                      {userData.avatar ? (
                        <img src={userData.avatar} alt={userData.name} className="w-8 h-8 rounded-full object-cover" />
                      ) : (
                        <User className="w-4 h-4 text-gray-600" />
                      )}
                    </div>
                    <span className="text-sm text-gray-700">{userData.name}</span>
                  </button>
                  
                  {/* 用户下拉菜单 */}
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="py-2">
                      <Link
                        to="/profile"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        个人中心
                      </Link>
                      <Link
                        to="/orders"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        我的订单
                      </Link>
                      <Link
                        to="/favorites"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        我的收藏
                      </Link>
                      <hr className="my-1" />
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center"
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        退出登录
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                   to="/auth"
                   className="text-gray-900 hover:text-gray-600 px-3 py-2 text-sm font-medium transition-colors flex items-center space-x-1"
                 >
                   <User className="w-4 h-4" />
                   <span>登录</span>
                 </Link>
              )}
            </div>

            {/* 购物车 */}
            <button
              onClick={toggleCart}
              className="relative p-2 text-gray-900 hover:text-gray-600 transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-gray-900 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </button>

            {/* 移动端菜单按钮 */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 text-gray-900 hover:text-gray-600 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* 移动端菜单 */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
            <div className="px-4 py-6 space-y-4">
              <Link 
                to="/" 
                className="block text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                首页
              </Link>
              <Link 
                to="/products" 
                className="block text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                全部商品
              </Link>
              <Link 
                to="/products/dress" 
                className="block text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                连衣裙
              </Link>
              <Link 
                to="/products/top" 
                className="block text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                上衣
              </Link>
              <Link 
                to="/products/bottom" 
                className="block text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                下装
              </Link>
              <Link 
                to="/products/accessories" 
                className="block text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                配饰
              </Link>
              
              {/* 移动端用户操作 */}
              <div className="border-t border-gray-200 pt-4 mt-4">
                {isLoggedIn && userData ? (
                  <>
                    <div className="flex items-center py-2 text-gray-900">
                      <User className="w-5 h-5 mr-2" />
                      <span>{userData.name}</span>
                    </div>
                    <Link
                      to="/profile"
                      className="block py-2 text-gray-600 hover:text-gray-900 transition-colors pl-7"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      个人中心
                    </Link>
                    <Link
                      to="/orders"
                      className="block py-2 text-gray-600 hover:text-gray-900 transition-colors pl-7"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      我的订单
                    </Link>
                    <Link
                      to="/favorites"
                      className="block py-2 text-gray-600 hover:text-gray-900 transition-colors pl-7"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      我的收藏
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full text-left py-2 text-gray-600 hover:text-gray-900 transition-colors pl-7 flex items-center"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      退出登录
                    </button>
                  </>
                ) : (
                  <Link
                     to="/auth"
                     className="block py-2 text-gray-600 hover:text-gray-900 transition-colors flex items-center"
                     onClick={() => setIsMobileMenuOpen(false)}
                   >
                     <User className="w-5 h-5 mr-2" />
                     登录/注册
                   </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
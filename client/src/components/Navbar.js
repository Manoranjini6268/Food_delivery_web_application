import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, User, LogOut, Store, Package } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { getCartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Store className="h-8 w-8 text-primary-600" />
            <span className="text-2xl font-bold text-primary-600">FoodExpress</span>
          </Link>

          <div className="flex items-center space-x-6">
            {user ? (
              <>
                {user.role === 'user' && (
                  <>
                    <Link to="/restaurants" className="text-gray-700 hover:text-primary-600 transition">
                      Restaurants
                    </Link>
                    <Link to="/orders" className="text-gray-700 hover:text-primary-600 transition">
                      My Orders
                    </Link>
                    <Link to="/cart" className="relative">
                      <ShoppingCart className="h-6 w-6 text-gray-700 hover:text-primary-600 transition" />
                      {getCartCount() > 0 && (
                        <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                          {getCartCount()}
                        </span>
                      )}
                    </Link>
                  </>
                )}
                {user.role === 'restaurant' && (
                  <>
                    <Link to="/restaurant/create" className="text-gray-700 hover:text-primary-600 transition">
                      Setup Restaurant
                    </Link>
                    <Link to="/restaurant/dashboard" className="text-gray-700 hover:text-primary-600 transition">
                      Dashboard
                    </Link>
                    <Link to="/restaurant/menu" className="text-gray-700 hover:text-primary-600 transition">
                      Menu
                    </Link>
                    <Link to="/restaurant/orders" className="text-gray-700 hover:text-primary-600 transition flex items-center">
                      <Package className="h-5 w-5 mr-1" />
                      Orders
                    </Link>
                  </>
                )}
                <div className="flex items-center space-x-4">
                  <Link to="/profile" className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition">
                    <User className="h-5 w-5" />
                    <span>{user.name}</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition"
                  >
                    <LogOut className="h-5 w-5" />
                    <span>Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-700 hover:text-primary-600 transition">
                  Login
                </Link>
                <Link to="/register" className="btn-primary">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

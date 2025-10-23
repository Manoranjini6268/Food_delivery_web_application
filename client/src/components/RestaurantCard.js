import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, DollarSign } from 'lucide-react';

const RestaurantCard = ({ restaurant }) => {
  return (
    <Link to={`/restaurant/${restaurant._id}`} className="block">
      <div className="card hover:shadow-xl transition-shadow cursor-pointer">
        <div className="relative h-48 mb-4 rounded-lg overflow-hidden bg-gray-200">
          <img
            src={restaurant.image || 'https://via.placeholder.com/400x300?text=Restaurant'}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
          {!restaurant.isActive && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span className="text-white font-semibold text-lg">Closed</span>
            </div>
          )}
        </div>
        
        <h3 className="text-xl font-bold text-gray-800 mb-2">{restaurant.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{restaurant.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-3">
          {restaurant.cuisine?.slice(0, 3).map((cuisine, index) => (
            <span key={index} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
              {cuisine}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="font-semibold">{restaurant.rating.toFixed(1)}</span>
            <span>({restaurant.totalReviews})</span>
          </div>
          
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>{restaurant.deliveryTime}</span>
          </div>
          
          <div className="flex items-center space-x-1">
            <DollarSign className="h-4 w-4" />
            <span>${restaurant.deliveryFee} delivery</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default RestaurantCard;


import { Link } from 'react-router-dom';
import { Star, MapPin } from 'lucide-react';
import type { Business } from '../types';

interface BusinessCardProps {
  business: Business;
}

export default function BusinessCard({ business }: BusinessCardProps) {
  const placeholderImage =
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop';

  return (
    <Link to={`/business/${business.id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden h-full flex flex-col">
        <div className="relative w-full h-48 bg-gray-100 overflow-hidden">
          <img
            src={business.logo_url || placeholderImage}
            alt={business.name}
            className="w-full h-full object-cover hover:scale-105 transition duration-300"
          />
          <div className="absolute top-3 right-3 bg-white rounded-full px-3 py-1 flex items-center gap-1 shadow-md">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-semibold text-gray-800">{business.rating.toFixed(1)}</span>
          </div>
        </div>

        <div className="p-4 flex-1 flex flex-col">
          <div className="mb-3">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{business.name}</h3>
            <p className="text-xs font-medium text-blue-600 mb-2">{business.category}</p>
            <div className="flex items-start gap-1 text-sm text-gray-600">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span className="line-clamp-2">{business.address}</span>
            </div>
          </div>

          <p className="text-xs text-gray-500 mb-4">
            {business.review_count} reviews
          </p>

          <button className="w-full mt-auto px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm">
            View Details
          </button>
        </div>
      </div>
    </Link>
  );
}

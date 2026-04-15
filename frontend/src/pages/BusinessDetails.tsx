import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, MapPin, Phone, Mail, Globe, ArrowLeft, ExternalLink } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';
import { businessesAPI } from '../services/api';
import type { Business, Product } from '../types';
import { GoogleMap, useJsApiLoader, MarkerF } from '@react-google-maps/api';

export default function BusinessDetails() {
  const { id } = useParams<{ id: string }>();
  const [business, setBusiness] = useState<Business | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_MAPS_KEY,
  });

  useEffect(() => {
    const fetchBusinessData = async () => {
      if (!id) return;

      setIsLoading(true);
      setError('');
      try {
        const businessData = await businessesAPI.getById(id);
        setBusiness(businessData);

        const productsData = await businessesAPI.getProducts(id);
        setProducts(productsData);
      } catch (err) {
        console.error('Failed to fetch business details:', err);
        setError('Failed to load business details. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchBusinessData();
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  if (error || !business) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link to="/search" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Businesses
          </Link>
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Business Not Found</h2>
            <p className="text-gray-600 mb-8">{error || 'The business you are looking for does not exist.'}</p>
            <Link
              to="/search"
              className="inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Back to Businesses
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const placeholderImage =
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop';

  // --- THIS IS THE CORRECT PLACE ---
  // We are now past the error/loading guards, so 'business' is guaranteed to exist.
  const mapCenter = {
    lat: business.latitude,
    lng: business.longitude,
  };

  const containerStyle = {
    width: '100%',
    height: '400px',
    borderRadius: '8px',
    marginBottom: '24px',
  };
  // ----------------------------------

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link to="/search" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Businesses
        </Link>

        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div className="relative w-full h-80 bg-gray-100 overflow-hidden">
            <img
              src={business.logo_url || placeholderImage}
              alt={business.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-4xl font-bold text-gray-900">{business.name}</h1>
                  <div className="flex items-center gap-1 bg-yellow-50 px-3 py-1 rounded-full">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-gray-900">{business.rating.toFixed(1)}</span>
                    <span className="text-sm text-gray-600">({business.review_count} reviews)</span>
                  </div>
                </div>
                <p className="text-lg text-blue-600 font-medium mb-2">{business.category}</p>
              </div>
            </div>

            <p className="text-gray-700 text-lg mb-8 leading-relaxed">{business.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                  Contact Information
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-gray-900 font-medium">{business.address}</p>
                      <p className="text-gray-600 text-sm">{business.city}</p>
                    </div>
                  </div>
                  <a href={`tel:${business.phone}`} className="flex items-center gap-3 text-blue-600 hover:text-blue-700">
                    <Phone className="w-5 h-5 flex-shrink-0" />
                    <span className="font-medium">{business.phone}</span>
                  </a>
                  <a href={`mailto:${business.email}`} className="flex items-center gap-3 text-blue-600 hover:text-blue-700">
                    <Mail className="w-5 h-5 flex-shrink-0" />
                    <span className="font-medium">{business.email}</span>
                  </a>
                  {business.website && (
                    <a
                      href={business.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-blue-600 hover:text-blue-700"
                    >
                      <Globe className="w-5 h-5 flex-shrink-0" />
                      <span className="font-medium">Visit Website</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {business.hours && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                    Business Hours
                  </h3>
                  <p className="text-gray-700 whitespace-pre-line">{business.hours}</p>
                </div>
              )}
            </div>

            {/* GOOGLE MAPS EMBED */}
            {isLoaded ? (
              <GoogleMap
                mapContainerStyle={containerStyle}
                center={mapCenter}
                zoom={15}
              >
                <MarkerF position={mapCenter} />
              </GoogleMap>
            ) : (
              <div className="w-full h-96 bg-gray-200 flex items-center justify-center rounded-lg mb-6">
                <p>Loading map...</p>
              </div>
            )}

            {/* This is the Get Directions link (now with correct href) */}
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(business.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Get Directions
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {products.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Products & Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <div key={product.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition">
                  <div className="relative w-full h-40 bg-gray-100">
                    <img
                      src={product.image_url || placeholderImage}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                    {product.description && (
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                    )}
                    <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                      <span className="text-xs font-medium text-blue-600">{product.category}</span>
                      <p className="text-lg font-bold text-gray-900">₹{product.price.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
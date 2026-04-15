import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; //
import { Building, Package, PlusCircle, Settings } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome, {user?.name}
        </h1>
        <p className="text-gray-600 mt-2">
          Account Type: <span className="font-semibold capitalize text-blue-600">{user?.role}</span>
        </p>
      </div>

      {/* VENDOR DASHBOARD */}
      {user?.role === 'vendor' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: Manage Business */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-blue-100 rounded-full">
                <Building className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold">My Business</h3>
            </div>
            <p className="text-gray-600 mb-6">Create or update your business profile, address, and logo.</p>
            <Link 
              to="/vendor/add-business" 
              className="inline-block w-full text-center py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Manage Business
            </Link>
          </div>

          {/* Card 2: Manage Products */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-green-100 rounded-full">
                <Package className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold">My Products</h3>
            </div>
            <p className="text-gray-600 mb-6">View and manage the products or services you offer.</p>
            <Link 
              to="/vendor/products" 
              className="inline-block w-full text-center py-2 px-4 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
            >
              View Products
            </Link>
          </div>

          {/* Card 3: Add New Product */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-purple-100 rounded-full">
                <PlusCircle className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold">Add Product</h3>
            </div>
            <p className="text-gray-600 mb-6">Add a new item to your catalog.</p>
            <Link 
              to="/vendor/add-product" 
              className="inline-block w-full text-center py-2 px-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
            >
              Add Product
            </Link>
          </div>
        </div>
      ) : (
        /* CUSTOMER DASHBOARD */
        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Explore Local Businesses</h2>
          <p className="text-gray-600 mb-8">Start browsing categories to find exactly what you need.</p>
          <Link to="/search" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Browse Businesses
          </Link>
        </div>
      )}
    </div>
  );
}
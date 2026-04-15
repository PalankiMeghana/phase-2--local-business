import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Utensils, Scissors, Wrench, Briefcase } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import BusinessCard from '../components/BusinessCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { businessesAPI } from '../services/api';
import type { Business } from '../types';

export default function Home() {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedBusinesses = async () => {
      try {
        const data = await businessesAPI.getAll();
        setBusinesses(data.slice(0, 6));
      } catch (error) {
        console.error('Failed to fetch businesses:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchFeaturedBusinesses();
  }, []);

  const categories = [
    { name: 'Food', icon: Utensils, color: 'text-orange-500' },
    { name: 'Salon', icon: Scissors, color: 'text-pink-500' },
    { name: 'Repair', icon: Wrench, color: 'text-gray-700' },
    { name: 'Services', icon: Briefcase, color: 'text-blue-600' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center py-16 sm:py-20 px-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-5xl font-bold mb-4 leading-tight">
            Support Local Businesses Near You
          </h1>
          <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-xl mx-auto">
            Connect with trusted local vendors and discover amazing services right in your community.
          </p>
          <div className="max-w-md mx-auto w-full">
            <SearchBar isHomePage />
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="max-w-6xl mx-auto w-full px-6 py-12 sm:py-16">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-10 text-center">
          Browse by Category
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 justify-items-center">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.name}
                to={`/search?category=${category.name}`}
                className="w-full max-w-[150px] sm:max-w-[180px]"
              >
                <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all p-6 sm:p-8 text-center cursor-pointer">
                  <Icon className={`w-10 h-10 sm:w-12 sm:h-12 ${category.color} mx-auto mb-3`} />
                  <h3 className="text-base sm:text-lg font-semibold text-gray-800">
                    {category.name}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FEATURED BUSINESSES */}
      <section className="max-w-6xl mx-auto w-full px-6 pb-16 sm:pb-20">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 text-center sm:text-left">
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4 sm:mb-0">
            Featured Businesses
          </h2>
          <Link
            to="/search"
            className="text-blue-600 hover:text-blue-700 font-medium transition"
          >
            View All →
          </Link>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-10">
            <LoadingSpinner />
          </div>
        ) : businesses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {businesses.map((business) => (
              <BusinessCard key={business.id} business={business} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">No businesses available yet.</p>
          </div>
        )}
      </section>

      {/* CALL-TO-ACTION SECTION */}
      <section className="bg-blue-600 text-white py-16 sm:py-20 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Are You a Business Owner?
          </h2>
          <p className="text-base sm:text-lg mb-8 opacity-90 leading-relaxed">
            Get discovered by customers in your area. Register your business today and grow your reach.
          </p>
          <Link
            to="/register"
            className="inline-block px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition"
          >
            Register Your Business
          </Link>
        </div>
      </section>
    </div>
  );
}

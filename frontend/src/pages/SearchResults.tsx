import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import BusinessCard from '../components/BusinessCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { businessesAPI } from '../services/api';
import type { Business } from '../types';

const CATEGORIES = ['Food', 'Salon', 'Repair', 'Services'];

export default function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const searchQuery = searchParams.get('q') || '';
  const categoryFilter = searchParams.get('category') || '';
  const [selectedCategory, setSelectedCategory] = useState(categoryFilter);
  const [sortBy, setSortBy] = useState('rating');

  useEffect(() => {
    const fetchBusinesses = async () => {
      setIsLoading(true);
      setError('');
      try {
        const data = await businessesAPI.getAll(
          selectedCategory || undefined,
          searchQuery || undefined
        );

        let filtered = data;

        if (sortBy === 'rating') {
          filtered = [...filtered].sort((a, b) => b.rating - a.rating);
        } else if (sortBy === 'distance') {
          filtered = [...filtered].sort((a, b) => (a.city.localeCompare(b.city)));
        }

        setBusinesses(filtered);
      } catch (err) {
        console.error('Failed to fetch businesses:', err);
        setError('Failed to load businesses. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchBusinesses();
  }, [searchQuery, selectedCategory, sortBy]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category === selectedCategory ? '' : category);
    const params = new URLSearchParams(searchParams);
    if (category === selectedCategory) {
      params.delete('category');
    } else {
      params.set('category', category);
    }
    setSearchParams(params);
  };

  const handleSearch = (query: string) => {
    const params = new URLSearchParams(searchParams);
    if (query) {
      params.set('q', query);
    } else {
      params.delete('q');
    }
    setSearchParams(params);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gray-50 border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Search Businesses</h1>
          <SearchBar onSearch={handleSearch} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 sticky top-20">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>

              <div className="mb-6">
                <h4 className="font-medium text-gray-700 mb-3">Category</h4>
                <div className="space-y-2">
                  {CATEGORIES.map((category) => (
                    <label key={category} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedCategory === category}
                        onChange={() => handleCategoryChange(category)}
                        className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-gray-700">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="sortBy" className="block font-medium text-gray-700 mb-2">
                  Sort By
                </label>
                <div className="relative">
                  <select
                    id="sortBy"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white pr-8"
                  >
                    <option value="rating">Highest Rated</option>
                    <option value="distance">Sort by City (A-Z)</option>
                  </select>
                  <ChevronDown className="absolute right-2 top-3 w-4 h-4 text-gray-600 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1">
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
                {error}
              </div>
            )}

            {isLoading ? (
              <LoadingSpinner />
            ) : businesses.length > 0 ? (
              <>
                <p className="text-gray-600 text-sm mb-4">
                  {businesses.length} business{businesses.length !== 1 ? 'es' : ''} found
                  {searchQuery && ` for "${searchQuery}"`}
                  {selectedCategory && ` in ${selectedCategory}`}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {businesses.map((business) => (
                    <BusinessCard key={business.id} business={business} />
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Businesses Found</h3>
                <p className="text-gray-600">
                  {searchQuery
                    ? `No results for "${searchQuery}". Try a different search.`
                    : 'Try adjusting your filters or search query.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

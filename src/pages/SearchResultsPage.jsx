import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
// 1. Import Firebase
import { db } from '../lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
// ---
import ProductCard from '../components/common/ProductCard';
import { Loader2 } from 'lucide-react';

// 2. This is the *same* fetch function from ProductListPage
const fetchProducts = async () => {
  const productsCollection = collection(db, 'products');
  const querySnapshot = await getDocs(productsCollection);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

const SearchResultsPage = () => {
  // 1. Get the search query from the URL (e.g., /search?q=...)
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || ''; // Get the 'q' parameter

  // 3. Fetch all products using our Firestore function
  const { data: products, isLoading, isError } = useQuery({
    queryKey: ['firestore-products'], // <-- Use same key as ProductListPage for caching
    queryFn: fetchProducts,
  });

  // 4. Filter the products based on the search query
  const filteredProducts = React.useMemo(() => {
    if (!products) return [];
    if (!query) return []; // Don't show anything if query is empty

    const lowerCaseQuery = query.toLowerCase();
    
    return products.filter(product => 
      // --- THIS IS THE FIX ---
      // Use product.name (from our data) instead of product.title (from old API)
      product.name.toLowerCase().includes(lowerCaseQuery) ||
      product.category.toLowerCase().includes(lowerCaseQuery)
    );
  }, [products, query]); // Re-run this logic only if products or query change

  // 5. Handle Loading State
  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-12 w-12 animate-spin text-blue-600" />
      </div>
    );
  }

  // 6. Handle Error State
  if (isError) {
    return (
      <div className="py-20 text-center text-red-500">
        Error: Could not fetch products. Please try again later.
      </div>
    );
  }

  // 7. Render the results
  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        Search Results
      </h1>
      
      {query ? (
        <p className="text-lg text-gray-600 mb-8">
          Showing results for: "<span className="font-semibold">{query}</span>"
        </p>
      ) : (
        <p className="text-lg text-gray-600 mb-8">
          Please enter a search term to begin.
        </p>
      )}

      {/* Show filtered products */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        // Show "no results" message
        query && !isLoading && (
          <div className="py-20 text-center">
            <h3 className="text-xl font-semibold text-gray-800">No products found</h3>
            <p className="mt-2 text-gray-500">
              We couldn't find any products matching your search.
            </p>
            <Link
              to="/products"
              className="mt-6 inline-block rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              View All Products
            </Link>
          </div>
        )
      )}
    </div>
  );
};

export default SearchResultsPage;


import React, { useState, useMemo } from 'react'; // 1. Import useState and useMemo
import { useQuery } from '@tanstack/react-query';
import { db } from '../lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import ProductCard from '../components/common/ProductCard';

// Firestore fetch function (unchanged)
const fetchProducts = async () => {
  const productsCollection = collection(db, 'products');
  const querySnapshot = await getDocs(productsCollection);
  
  const products = querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));
  
  return products;
};

// 2. --- THIS IS THE FIX ---
// The values in our database (from sample-products.js)
// are "Men's Clothing", "Women's Clothing", etc.
const categoryMap = {
  'All': 'All',
  'Men': "Men's Clothing",
  'Women': "Women's Clothing",
  'Kids': "Kids' Clothing"
};
// This array is for our buttons (this stays the same)
const displayCategories = ['All', 'Men', 'Women', 'Kids'];
// --- END OF FIX ---


const ProductListPage = () => {
  // 3. Add state to track the selected *display* category
  const [selectedCategory, setSelectedCategory] =  useState('All');

  // Fetch all products (unchanged)
  const { data: allProducts, isLoading, isError } = useQuery({
    // --- THIS IS THE FIX ---
    // We change the key to force a refetch and bust the cache
    queryKey: ['firestore-products'], 
    // --- END OF FIX ---
    queryFn: fetchProducts,
  });

  // 4. --- UPDATED FILTER LOGIC ---
  const filteredProducts = useMemo(() => {
    if (!allProducts) {
      return [];
    }
    
    // Get the *database value* (e.g., "Men's Clothing") from our map
    const filterValue = categoryMap[selectedCategory];

    if (filterValue === 'All') {
      return allProducts;
    }
    // Filter using the correct database value
    return allProducts.filter(product => product.category === filterValue);
  }, [allProducts, selectedCategory]);
  // --- END OF UPDATE ---

  // --- Render Loading State ---
  if (isLoading) {
    return (
      <div>
        <h1 className="mb-8 text-3xl font-bold text-gray-900">Products</h1>
        {/* We can show a simple "Loading..." for the tabs */}
        <div className="mb-8 h-10 w-full animate-pulse rounded bg-gray-200"></div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="rounded-lg border border-gray-200 bg-white shadow-sm">
              <div className="relative h-48 w-full animate-pulse bg-gray-200"></div>
              <div className="p-4">
                <div className="h-4 w-3/4 animate-pulse rounded bg-gray-200"></div>
                <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-gray-200"></div>
                {/* --- TYPO FIX: w-1G/3 corrected to w-1/3 --- */}
                <div className="mt-4 h-6 w-1/3 animate-pulse rounded bg-gray-200"></div>
                <div className="mt-2 h-10 w-full animate-pulse rounded bg-gray-200"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // --- Render Error State ---
  if (isError) {
    return <div className="text-center text-lg text-red-600">Error loading products.</div>;
  }

  // --- Render Success State ---
  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold text-gray-900">Products</h1>
      
      {/* 5. --- UPDATED CATEGORY TABS --- */}
      {/* We map over the `displayCategories` to create the buttons */}
      <div className="mb-8 flex space-x-2 rounded-lg border border-gray-200 bg-gray-50 p-1.5">
        {displayCategories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)} // Set the state to the display name ("Men")
            className={`w-full rounded-md px-3 py-2 text-sm font-medium transition-colors
              ${selectedCategory === category
                ? 'bg-blue-600 text-white shadow-sm' // Active tab style
                : 'text-gray-700 hover:bg-gray-100' // Inactive tab style
              }
            `}
          >
            {category} {/* This shows the pretty name ("Men") */}
          </button>
        ))}
      </div>
      {/* --- END OF UPDATE --- */}

      {/* 6. Render the filtered products */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        // Show a message if no products match the filter
        <div className="py-20 text-center">
          <p className="text-lg text-gray-600">No products found in this category.</p>
        </div>
      )}
    </div>
  );
};

export default ProductListPage;


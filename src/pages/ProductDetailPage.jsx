import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

// --- Redux Imports ---
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../store/features/cartSlice';
// 1. Import our new wishlist actions and selector
import { toggleWishlistItem, selectIsItemInWishlist } from '../store/features/wishlistSlice';

// 2. Import icons
import { Heart, Star, ChevronLeft } from 'lucide-react';

// --- API Fetching Function ---
const fetchProduct = async (id) => {
  const { data } = await axios.get(`https://fakestoreapi.com/products/${id}`);
  return data;
};

const ProductDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  // --- Data Fetching ---
  const { data: product, isLoading, isError } = useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProduct(id),
  });

  // 3. Check if this item is in the wishlist
  // We use `product?.id` to safely handle the initial loading state
  const isWishlisted = useSelector((state) => 
    selectIsItemInWishlist(state, product?.id)
  );

  // --- Handlers ---
  const handleAddToCart = () => {
    dispatch(addItem(product));
  };
  
  // 4. Add handler for toggling wishlist
  const handleToggleWishlist = () => {
    dispatch(toggleWishlistItem(product));
  };

  // --- Render States ---
  if (isLoading) {
    return <div className="text-center py-20">Loading product...</div>;
  }

  if (isError) {
    return <div className="text-center py-20 text-red-600">Error loading product.</div>;
  }

  if (!product) {
    return <div className="text-center py-20">Product not found.</div>;
  }

  return (
    <div>
      <Link to="/products" className="mb-6 inline-flex items-center text-sm font-medium text-blue-600 hover:underline">
        <ChevronLeft size={16} className="mr-1" />
        Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Image Column */}
        <div className="flex items-center justify-center rounded-lg border bg-white p-8">
          <img
            src={product.image}
            alt={product.title}
            className="h-96 w-full object-contain"
          />
        </div>

        {/* Details Column */}
        <div>
          <span className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            {product.category}
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
            {product.title}
          </h1>
          
          {/* Price */}
          <p className="mt-4 text-4xl font-extrabold text-gray-900">
            ${product.price.toFixed(2)}
          </p>
          
          {/* Rating */}
          <div className="mt-4 flex items-center">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className={
                    i < Math.round(product.rating.rate)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }
                />
              ))}
            </div>
            <span className="ml-2 text-sm text-gray-500">
              ({product.rating.count} reviews)
            </span>
          </div>
          
          {/* Description */}
          <p className="mt-6 text-base text-gray-700">
            {product.description}
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex items-center gap-4">
            <button
              onClick={handleAddToCart}
              className="flex-1 rounded-md bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              Add to Cart
            </button>
            
            {/* 5. Wishlist Button */}
            <button
              onClick={handleToggleWishlist}
              className="rounded-md border bg-white p-3 text-gray-400 shadow-sm hover:text-red-500"
            >
              <Heart 
                size={24} 
                className={isWishlisted ? 'fill-red-500 text-red-500' : ''} 
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
import React from 'react';
import { Link } from 'react-router-dom';

// --- Redux Imports ---
// 1. Import hooks and actions
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../../store/features/cartSlice';
// 2. Import our new wishlist actions and selector
import { toggleWishlistItem, selectIsItemInWishlist } from '../../store/features/wishlistSlice';

// 3. Import the Heart icon
import { Heart } from 'lucide-react';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  
  // 4. Check if this specific item is in the wishlist
  const isWishlisted = useSelector((state) => selectIsItemInWishlist(state, product.id));

  // 5. Handlers
  const handleAddToCart = (e) => {
    e.preventDefault(); 
    dispatch(addItem(product));
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault(); // Stop the card's link
    dispatch(toggleWishlistItem(product));
  };

  if (!product) {
    return null;
  }

  return (
    <Link 
      to={`/product/${product.id}`} 
      className="group relative flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:shadow-md"
    >
      {/* Product Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain object-center p-4 transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* 6. Wishlist Button (Heart Icon) */}
        <button
          onClick={handleToggleWishlist}
          className="absolute top-3 right-3 z-10 rounded-full bg-white p-2 text-gray-400 shadow-md transition-colors hover:text-red-500"
        >
          <Heart 
            size={18} 
            // 7. Fill the heart if it's wishlisted
            className={isWishlisted ? 'fill-red-500 text-red-500' : ''} 
          />
        </button>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <h3 className="truncate text-sm font-semibold text-gray-800" title={product.title}>
            {product.title}
          </h3>
          <p className="mt-1 text-xs capitalize text-gray-500">{product.category}</p>
        </div>

        <div className="mt-4">
          <p className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</p>
          <button
            onClick={handleAddToCart}
            className="mt-2 w-full rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
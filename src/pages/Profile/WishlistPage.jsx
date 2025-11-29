import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import ProductCard from '../../components/common/ProductCard'; // <-- We can reuse our card!
import { Heart } from 'lucide-react';

const WishlistPage = () => {
  // Read the items from the wishlist state
  const wishlistItems = useSelector((state) => state.wishlist.items);

  return (
    <div className="mx-auto max-w-7xl py-12">
      <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>

      {wishlistItems.length === 0 ? (
        // Show this if the wishlist is empty
        <div className="mt-8 flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 py-24 text-center">
          <Heart size={48} className="text-gray-400" />
          <h2 className="mt-4 text-xl font-semibold text-gray-800">Your wishlist is empty</h2>
          <p className="mt-2 text-gray-500">Add items you love to your wishlist to see them here.</p>
          <Link
            to="/products"
            className="mt-6 rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            Find Products
          </Link>
        </div>
      ) : (
        // Show this if there are items
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {wishlistItems.map((product) => (
            // We just reuse the ProductCard component!
            // The card's heart button will even work correctly.
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
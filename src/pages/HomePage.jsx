import React, { useRef } from 'react'; // <-- Import useRef
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { db } from '../lib/firebase';
import { collection, getDocs, query, limit } from 'firebase/firestore';
import ProductCard from '../components/common/ProductCard';

// --- Icons for new sections ---
import { Star, Users, Shield, ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react'; // <-- Import arrows

// --- 1. Fetching Logic (Unchanged) ---
const fetchFeaturedProducts = async () => {
  const productsCollection = collection(db, 'products');
  // --- CHANGE: Fetch 8 products for a better loop ---
  const q = query(productsCollection, limit(8));
  
  const querySnapshot = await getDocs(q);
  
  const products = querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));
  
  return products;
};

// --- 2. Main HomePage Component ---
const HomePage = () => {
  const { data: products, isLoading, isError } = useQuery({
    queryKey: ['featuredProducts'],
    queryFn: fetchFeaturedProducts,
  });

  return (
    // Add more vertical spacing between new sections
    <div className="space-y-24">
      {/* 1. Hero Section (Updated) */}
      <HeroSection />

      {/* 2. Featured Products "Carousel" (Updated) */}
      <FeaturedProducts products={products} isLoading={isLoading} isError={isError} />
      
      {/* 3. Stats Section (New) */}
      <StatsSection />

      {/* 4. Testimonials Section (New) */}
      <TestimonialsSection />
    </div>
  );
};

// --- 3. New & Updated Child Components ---

// --- Hero Section ---
const HeroSection = () => (
  <div
    className="relative rounded-lg bg-cover bg-center p-8 text-center shadow-lg"
    // This is the new background image
    style={{
      backgroundImage: "url('https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%D%D&auto=format&fit=crop&w=1471&q=80')",
      minHeight: '400px', // Give it some height
    }}
  >
    {/* Semi-transparent overlay to make text readable */}
    <div className="absolute inset-0 rounded-lg bg-black/50"></div>
    
    {/* Content is relative, so it sits on top of the overlay */}
    <div className="relative z-10 flex h-full flex-col items-center justify-center">
      <h1 className="text-4xl font-bold tracking-tight text-white lg:text-5xl">
        Welcome to E-Store
      </h1>
      <p className="mt-4 text-lg text-gray-200">
        Your one-stop shop for the best clothing.
      </p>
      <div className="mt-6">
        <Link
          to="/products"
          className="rounded-md bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          Shop All Products
        </Link>
      </div>
    </div>
  </div>
);

// --- Featured Products Section ---
// Now a horizontal-scrolling carousel with buttons
const FeaturedProducts = ({ products, isLoading, isError }) => {
  const scrollRef = useRef(null);

  // --- THIS IS THE FIXED SCROLL LOGIC ---
  const scroll = (direction) => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      
      // We know our cards are w-64 (256px) and have space-x-6 (24px)
      const cardWidth = 256;
      const cardGap = 24;
      const scrollAmount = cardWidth + cardGap;
      
      const atStart = current.scrollLeft < scrollAmount;
      // Check if we are near the end (within one scroll)
      const atEnd = current.scrollWidth - current.scrollLeft - current.offsetWidth < scrollAmount;

      if (direction === 'left') {
        if (atStart) {
          // At the start, loop to the end
          current.scrollTo({ left: current.scrollWidth, behavior: 'smooth' });
        } else {
          current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        }
      } else { // direction === 'right'
        if (atEnd) {
          // At the end, loop to the start
          current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
      }
    }
  };
  // --- END OF FIXED LOGIC ---

  return (
    <div className="relative">
      <h2 className="mb-8 text-3xl font-bold text-gray-900">
        Featured Products
      </h2>
      
      {/* Scroll Buttons */}
      <button
        onClick={() => scroll('left')}
        className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow-md backdrop-blur-sm hover:bg-white disabled:opacity-50"
        aria-label="Scroll left"
      >
        <ChevronLeft size={24} className="text-gray-700" />
      </button>
      <button
        onClick={() => scroll('right')}
        className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow-md backdrop-blur-sm hover:bg-white disabled:opacity-50"
        aria-label="Scroll right"
      >
        <ChevronRight size={24} className="text-gray-700" />
      </button>

      {/* Horizontal Scroll Container */}
      <div
        ref={scrollRef} // Add the ref here
        className="flex overflow-x-auto space-x-6 pb-4 scroll-smooth snap-x snap-mandatory" // Correct Tailwind classes
      >
        {isLoading ? (
          // Show 8 loading skeletons
          <>
            <LoadingSkeleton />
            <LoadingSkeleton />
            <LoadingSkeleton />
            <LoadingSkeleton />
            <LoadingSkeleton />
            <LoadingSkeleton />
            <LoadingSkeleton />
            <LoadingSkeleton />
          </>
        ) : isError ? (
          <p className="text-red-600">Error loading products.</p>
        ) : (
          // Show real products
          products && products.map((product) => (
            // Wrapper to define card width in a carousel
            <div key={product.id} className="w-64 flex-shrink-0 snap-start"> {/* Correct class */}
              <ProductCard product={product} />
            </div>
          ))
        )}
      </div>
    </div>
  );
};


// --- Stats Section ---
const StatsSection = () => (
  <div className="rounded-lg bg-gray-50 p-8 lg:p-12">
    <div className="mx-auto max-w-7xl">
      <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
        {/* Stat 1 */}
        <div className="flex flex-col items-center">
          <Users size={32} className="text-blue-600" />
          <p className="mt-2 text-3xl font-bold text-gray-900">10,000+</p>
          <p className="text-sm font-medium text-gray-500">Happy Customers</p>
        </div>
        {/* Stat 2 */}
        <div className="flex flex-col items-center">
          <ShoppingBag size={32} className="text-blue-600" />
          <p className="mt-2 text-3xl font-bold text-gray-900">200+</p>
          <p className="text-sm font-medium text-gray-500">Brands Associated</p>
        </div>
        {/* Stat 3 */}
        <div className="flex flex-col items-center">
          <Shield size={32} className="text-blue-600" />
          <p className="mt-2 text-3xl font-bold text-gray-900">100%</p>
          <p className="text-sm font-medium text-gray-500">Secure Shopping</p>
        </div>
        {/* Stat 4 */}
        <div className="flex flex-col items-center">
          <Star size={32} className="text-blue-600" />
          <p className="mt-2 text-3xl font-bold text-gray-900">4.8/5</p>
          <p className="text-sm font-medium text-gray-500">Average Rating</p>
        </div>
      </div>
    </div>
  </div>
);

// --- Testimonials Section ---
const TestimonialsSection = () => (
  <div className="mx-auto max-w-7xl">
    <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">
      What Our Customers Say
    </h2>
    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
      {/* Testimonial 1 */}
      <div className="rounded-lg border bg-white p-6 shadow-sm">
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />)}
        </div>
        <blockquote className="mt-4 text-gray-700">
          "The quality of the t-shirt I bought was amazing! Fast shipping and great customer service. Will definitely shop here again."
        </blockquote>
        <p className="mt-4 font-semibold text-gray-900">Sarah K.</p>
        <p className="text-sm text-gray-500">Verified Customer</p>
      </div>
      {/* Testimonial 2 */}
      <div className="rounded-lg border bg-white p-6 shadow-sm">
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />)}
        </div>
        <blockquote className="mt-4 text-gray-700">
          "Found the perfect dress for a party. The fit was true to size and it looked exactly like the picture. So happy with my purchase!"
        </blockquote>
        <p className="mt-4 font-semibold text-gray-900">Jessica M.</p>
        <p className="text-sm text-gray-500">Verified Customer</p>
      </div>
      {/* Testimonial 3 */}
      <div className="rounded-lg border bg-white p-6 shadow-sm">
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />)}
        </div>
        <blockquote className="mt-4 text-gray-700">
          "Great selection of men's jeans. The horizontal-scrolling on the website is super smooth. Found my new favorite pair."
        </blockquote>
        <p className="mt-4 font-semibold text-gray-900">David R.</p>
        <p className="text-sm text-gray-500">Verified Customer</p>
      </div>
    </div>
  </div>
);

// --- Loading Skeleton (Unchanged) ---
const LoadingSkeleton = () => (
  <div className="w-64 flex-shrink-0 rounded-lg border border-gray-200 bg-white shadow-sm">
    <div className="relative h-48 w-full animate-pulse bg-gray-200"></div>
    <div className="p-4">
      <div className="h-4 w-3/4 animate-pulse rounded bg-gray-200"></div>
      <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-gray-200"></div>
      <div className="mt-4 h-6 w-1/3 animate-pulse rounded bg-gray-200"></div>
      <div className="mt-2 h-10 w-full animate-pulse rounded bg-gray-200"></div>
    </div>
  </div>
);

export default HomePage;


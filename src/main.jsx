// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

// --- 1. Import Providers ---
import { Provider } from 'react-redux'
import { store } from './store/store.js'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

// --- 2. Import Layout & Styles ---
import App from './App.jsx'
import './styles/index.css'

// --- 3. Import Page Components ---
// Public Pages
import HomePage from './pages/HomePage.jsx'
import ProductListPage from './pages/ProductListPage.jsx'
import CartPage from './pages/CartPage.jsx'
import ProductDetailPage from './pages/ProductDetailPage.jsx'
import ConfirmationPage from './pages/ConfirmationPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'

// --- 4. Import Static Pages ---
import AboutPage from './pages/AboutPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import FaqPage from './pages/FaqPage.jsx'
import PolicyPage from './pages/PolicyPage.jsx'

// Protected Pages & Wrapper
import ProtectedRoute from './components/common/ProtectedRoute.jsx'
import CheckoutPage from './pages/CheckoutPage.jsx'
import AccountDashboard from './pages/Profile/AccountDashboard.jsx'
import OrderHistoryPage from './pages/Profile/OrderHistoryPage.jsx'
import WishlistPage from './pages/Profile/WishlistPage.jsx'

// --- 5. Import the Error Page ---
import ErrorPage from './pages/ErrorPage.jsx'

// --- 6. Import the new Search Page ---
import SearchResultsPage from './pages/SearchResultsPage.jsx'

// --- 7. IMPORT THE SEEDER SCRIPT ---
// import { seedDatabase } from './lib/seedDatabase.js';

// --- 8. (TEMPORARY) CALL THE SEEDER FUNCTION ---
// This will run ONCE when your app loads in the browser.
// It will upload all your products.
// seedDatabase();
// --- ---

// --- 9. Create Query Client ---
const queryClient = new QueryClient();

// --- 10. Define Router ---
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />, 
    
    // --- Add the Error Element here ---
    // This tells the router to show <ErrorPage /> for any routing errors
    errorElement: <ErrorPage />, 
    
    children: [
      // --- Public Routes ---
      { path: '/', element: <HomePage /> },
      { path: '/products', element: <ProductListPage /> },
      { path: '/product/:id', element: <ProductDetailPage /> },
      { path: '/cart', element: <CartPage /> },
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
      { path: '/confirmation', element: <ConfirmationPage /> },
      { path: '/search', element: <SearchResultsPage /> }, // <-- New route

      // --- Static Routes ---
      { path: '/about', element: <AboutPage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '/faq', element: <FaqPage /> },
      { path: '/policy/privacy', element: <PolicyPage /> },

      // --- Protected Routes ---
      {
        element: <ProtectedRoute />,
        children: [
          { path: '/checkout', element: <CheckoutPage /> },
          { path: '/account', element: <AccountDashboard /> },
          { path: '/account/orders', element: <OrderHistoryPage /> },
          { path: '/account/wishlist', element: <WishlistPage /> },
        ]
      },
    ],
  },
]);

// --- 11. Render App ---
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>
    </QueryClientProvider>
  </React.StrictMode>,
)


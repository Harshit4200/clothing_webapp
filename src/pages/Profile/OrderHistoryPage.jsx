import React from 'react';
import { Link } from 'react-router-dom';
import { Package, CheckCircle, Truck, ChevronDown, ChevronUp } from 'lucide-react';

// --- Mock Data ---
// In a real app, this would come from an API.
const mockOrders = [
  {
    id: 'A1B2C3D4',
    date: 'October 28, 2025',
    status: 'Delivered',
    total: 114.98,
    items: [
      { id: 1, title: 'Fjallraven - Foldsack No. 1 Backpack', price: 109.95, quantity: 1, image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg' },
      { id: 2, title: 'Mens Casual T-Shirts', price: 22.3, quantity: 2, image: 'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg' }
    ]
  },
  {
    id: 'E5F6G7H8',
    date: 'October 22, 2025',
    status: 'Shipped',
    total: 55.99,
    items: [
      { id: 3, title: 'John Hardy Women\'s Legends Naga Bracelet', price: 695, quantity: 1, image: 'https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg' }
    ]
  },
];
// We'll just show the first order for this example, but you could map over `mockOrders`
// Note: The prices in the items don't add up to the total, this is just static mock data.

// A component for a single order
const OrderDetails = ({ order }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Delivered':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'Shipped':
        return <Truck className="h-5 w-5 text-blue-500" />;
      default:
        return <Package className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
      {/* Order Header */}
      <div 
        className="flex cursor-pointer items-center justify-between p-6"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6">
          <div className="mb-2 sm:mb-0">
            <p className="text-sm font-medium text-gray-900">Order ID</p>
            <p className="text-xs text-gray-500">{order.id}</p>
          </div>
          <div className="mb-2 sm:mb-0">
            <p className="text-sm font-medium text-gray-900">Date Placed</p>
            <p className="text-xs text-gray-500">{order.date}</p>
          </div>
          <div className="mb-2 sm:mb-0">
            <p className="text-sm font-medium text-gray-900">Total Amount</p>
            <p className="text-xs font-semibold text-gray-700">${order.total.toFixed(2)}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {getStatusIcon(order.status)}
            <span className="text-sm font-medium">{order.status}</span>
          </div>
          {isOpen ? <ChevronUp className="h-5 w-5 text-gray-400" /> : <ChevronDown className="h-5 w-5 text-gray-400" />}
        </div>
      </div>

      {/* Collapsible Order Items */}
      {isOpen && (
        <div className="border-t border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900">Items in this order</h3>
          <ul className="mt-4 divide-y divide-gray-200">
            {order.items.map((item) => (
              <li key={item.id} className="flex py-4">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="h-16 w-16 rounded-md object-contain"
                />
                <div className="ml-4 flex flex-1 flex-col">
                  <Link to={`/product/${item.id}`} className="text-sm font-medium text-gray-800 hover:underline">
                    {item.title}
                  </Link>
                  <span className="text-sm text-gray-500">Qty: {item.quantity}</span>
                  <span className="mt-auto text-sm font-medium text-gray-900">${item.price.toFixed(2)}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

const OrderHistoryPage = () => {
  return (
    <div className="mx-auto max-w-7xl py-12">
      <h1 className="text-3xl font-bold text-gray-900">Order History</h1>
      
      {mockOrders.length === 0 ? (
        <div className="mt-8 text-center">
          <p className="text-gray-600">You haven't placed any orders yet.</p>
          <Link to="/products" className="mt-4 inline-block text-blue-600 hover:underline">
            Start Shopping &rarr;
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          {mockOrders.map((order) => (
            <OrderDetails key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistoryPage;
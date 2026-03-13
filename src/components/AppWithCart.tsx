import { BrowserRouter as Router, Routes, Route, Link, useParams, redirect } from 'react-router-dom';
import type { CartState } from './CartProvider';
import ProductListPage from '../pages/ProductListPage';
import ProductDetailsPage from '../pages/ProductDetailsPage';
import CartPage from '../pages/CartPage';
import CartItem from './CartItem';
import '../App.css';

interface AppWithCartProps {
  context: {
    state: CartState;
    dispatch: React.Dispatch<any>;
  };
}

export function AppWithCart({ context }: AppWithCartProps) {
  const { id } = useParams();

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-xl font-bold text-blue-600">MyStore</span>
            </Link>

            <div className="flex items-center gap-6">
              <Link to="/cart" className="relative group">
                <div className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <svg
                    className="w-6 h-6 text-gray-700"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.32a1 1 0 0 0 2 .02V11z"></path>
                  </svg>
                </div>
                {context.state.totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    {context.state.totalItems}
                  </span>
                )}
              </Link>
            </div>
          </nav>
        </header>

        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<ProductListPage />} />
            <Route path="/product/:id" element={<ProductDetailsPage />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </main>

        <footer className="bg-white border-t mt-12 py-8">
          <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
            © 2026 MyStore Demo. Built with React, TypeScript, and Vite.
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default AppWithCart;

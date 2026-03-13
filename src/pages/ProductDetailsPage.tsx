import { useParams } from 'react-router-dom';
import { useCartContext } from '../providers';
import { useFakeStoreApi } from '../hooks';
import type { JSX } from 'react';
import type { Product } from '../types';

function ProductDetailsPage(): JSX.Element {
  const { dispatch } = useCartContext();
  const { id } = useParams();
  const { data: product, loading, error } = useFakeStoreApi<Product>(`/products/${id}`);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-3xl font-bold mb-4">Product not found</h1>
        <p className="text-gray-600 mb-8">The product you're looking for doesn't exist.</p>
        <a href="/" className="inline-block px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">
          Go back to products
        </a>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => window.history.back()}
        className="mb-6 text-blue-500 hover:text-blue-700 flex items-center gap-2"
      >
        ← Back to products
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="w-full max-w-sm rounded-lg shadow-md"
          />
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
          <p className="text-2xl text-blue-600 mb-4">£{product.price.toFixed(2)}</p>

          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-2">Description</h2>
            <p className="text-gray-700">{product.description}</p>
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-2">Category</h2>
            <p className="text-gray-700">{product.category}</p>
          </div>

          <button
            onClick={() => dispatch({ type: 'ADD_ITEM', payload: { product, quantity: 1 } })}
            className="mt-6 px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.32a1 1 0 0 0 2 .02V11z"></path>
            </svg>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsPage;

import { useState, useEffect, type JSX } from 'react';
import { useParams } from 'react-router-dom';
import type { Product } from '../types';
import { useCartContext } from '../providers';

interface FetchResult {
  product: Product | null;
  loading: boolean;
  error: string | null;
}

function ProductDetailsPage(): JSX.Element {
  const { dispatch } = useCartContext();
  const { id } = useParams();
  const [data, setData] = useState<FetchResult>({
    product: null,
    loading: false,
    error: null,
  });

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setData({
          ...data,
          loading: true,
        });
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!response.ok) throw new Error('Failed to fetch product');
        const result: Product = await response.json() as Product;
        setData({
          ...data,
          product: result,
          loading: false,
        });
      } catch (error) {
        setData({
          ...data,
          loading: false,
          error: error instanceof Error ? error.message : 'An error occurred',
        });
      }
    };

    fetchProduct();
  }, [id]);

  if (data.loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
      </div>
    );
  }

  if (data.error) {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8">
        <p className="text-red-600">{data.error}</p>
      </div>
    );
  }

  if (!data.product) {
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
            src={data.product.image}
            alt={data.product.title}
            className="w-full max-w-sm rounded-lg shadow-md"
          />
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="text-3xl font-bold mb-2">{data.product.title}</h1>
          <p className="text-2xl text-blue-600 mb-4">£{data.product.price.toFixed(2)}</p>

          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-2">Description</h2>
            <p className="text-gray-700">{data.product.description}</p>
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-2">Category</h2>
            <p className="text-gray-700">{data.product.category}</p>
          </div>

          <button
            onClick={() => dispatch({ type: 'ADD_ITEM', payload: { product: data.product as Product, quantity: 1 } })}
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

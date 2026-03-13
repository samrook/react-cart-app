import { useState, useEffect, type JSX } from 'react';
import ProductCard from '../components/ProductCard';
import type { Product } from '../types';

interface FetchResult {
  products: Product[];
  loading: boolean;
  error: string | null;
}

function ProductListPage(): JSX.Element {
  const [data, setData] = useState<FetchResult>({
    products: [],
    loading: false,
    error: null,
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setData({
          ...data,
          loading: true,
        })
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) throw new Error('Failed to fetch products');
        const result = await response.json();
        setData({
          ...data,
          products: result,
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

    fetchProducts();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Products</h1>

      {data.loading && (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
        </div>
      )}

      {data.error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8">
          <p className="text-red-600">{data.error}</p>
        </div>
      )}

      {!data.loading && !data.error && data.products.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {data.products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      )}

      {!data.loading && !data.error && data.products.length === 0 && !data.error && (
        <div className="text-center py-12">
          <p className="text-gray-500">No products found</p>
        </div>
      )}
    </div>
  );
}

export default ProductListPage;

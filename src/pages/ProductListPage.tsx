import ProductCard from '../components/ProductCard';
import { useFakeStoreApi } from '../hooks';
import type { JSX } from 'react';
import type { Product } from '../types';

function ProductListPage(): JSX.Element {
  const { data: products, loading, error } = useFakeStoreApi<Product[]>('/products');

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Products</h1>

      {loading && (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      {!loading && !error && products && products.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      )}

      {!loading && !error && (!products || products.length === 0) && (
        <div className="text-center py-12">
          <p className="text-gray-500">No products found</p>
        </div>
      )}
    </div>
  );
}

export default ProductListPage;

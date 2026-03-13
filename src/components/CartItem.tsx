import type { JSX } from 'react';
import type { Product } from '../types';

interface CartItemProps {
  product: Product;
  quantity: number;
  onQuantityChange: (productId: string, newQuantity: number) => void;
}

export function CartItem({ product, quantity, onQuantityChange }: CartItemProps): JSX.Element {
  return (
    <div className="flex items-center gap-4 p-4 border rounded-lg bg-gray-50">
      <img
        src={product.image}
        alt={product.title}
        className="w-16 h-16 object-cover rounded"
      />

      <div className="flex-1">
        <h3 className="font-semibold text-sm">{product.title}</h3>
        <p className="text-blue-600 font-bold">${product.price.toFixed(2)}</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onQuantityChange(product.id, quantity - 1)}
          disabled={quantity <= 1}
          className="w-8 h-8 flex items-center justify-center rounded border hover:bg-gray-100 disabled:opacity-50"
        >
          −
        </button>

        <span className="font-semibold w-6 text-center">{quantity}</span>

        <button
          onClick={() => onQuantityChange(product.id, quantity + 1)}
          className="w-8 h-8 flex items-center justify-center rounded border hover:bg-gray-100"
        >
          +
        </button>
      </div>
    </div>
  );
}

export default CartItem;

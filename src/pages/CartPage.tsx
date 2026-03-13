import { useState } from 'react';
import { useContext } from 'react';
import CartProvider, { type CartState } from '../components/CartProvider';
import CartItem from '../components/CartItem';
import type { Product } from '../types';


function CartPage(): JSX.Element {
  const { state, dispatch } = useContext(CartProvider);

  // Local state for quantity changes (simpler approach without context)
  const [localQuantities, setLocalQuantities] = useState<Record<string, number>>({});

  // Handle quantity change for local cart display
  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity < 1) {
      dispatch({ type: 'REMOVE_ITEM', payload: { productId } });
      return;
    }
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, newQuantity } });
  };

  const formatPrice = (price: number): string => {
    return price.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      {state.items.length === 0 ? (
        <div className="bg-gray-50 border-l-4 border-gray-400 p-6 rounded">
          <p className="text-gray-600 text-center">Your cart is empty</p>
          <button
            onClick={() => window.history.back()}
            className="mt-4 px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto">
          <div className="space-y-4 mb-8">
            {state.items.map((product) => (
              <CartItem
                key={product.id}
                product={product}
                quantity={localQuantities[product.id] || 1}
                onQuantityChange={handleQuantityChange}
              />
            ))}
          </div>

          <div className="border-t pt-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold">Subtotal:</span>
              <span className="text-xl font-bold">£{formatPrice(state.totalPrice)}</span>
            </div>

            <button
              onClick={() => alert('Checkout functionality would go here!')}
              className="w-full py-3 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;

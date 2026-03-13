import { useState, type JSX } from 'react';
import type { Product } from '../types';
import './ProductCard.css';
import { Link } from 'react-router-dom';
import { useCartContext } from '../providers';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps): JSX.Element {
  const [imageError, setImageError] = useState(false);
  const {dispatch} = useCartContext();

  const formatPrice = (price: number): string => {
    return `£${price.toFixed(2)}`;
  };

  const productUrl = `/product/${product.id}`;

  return (
    <div className="product-card">
      <Link to={productUrl}>
        <div className="product-card-image">
          <img
            src={product.image}
            alt={product.title}
            className={imageError ? 'product-card-image--error' : ''}
            onError={() => setImageError(true)}
          />
          {imageError && (
            <div className="product-card-image--placeholder">
              <svg
                className="w-12 h-12 mx-auto text-gray-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>
            </div>
          )}
        </div>

        <div className="product-card-info">
          <h3 className="product-card-title">{product.title}</h3>
          <p className="product-card-category">{product.category}</p>
          <div className="product-card-price">
            <span className="product-card-price--current">{formatPrice(product.price)}</span>
          </div>
        </div>

        <button
          onClick={(e) => {
            e.preventDefault();
            dispatch({ type: 'ADD_ITEM', payload: { product, quantity: 1 } });
          }}
          className="product-card-add-btn"
        >
          <svg
            className="w-5 h-5"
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
        </button>
      </Link>
    </div>
  );
}

export default ProductCard;

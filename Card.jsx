import { useCart } from './Cart';

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(product.price);

  return (
    <article className="card">
      <img src={product.thumbnail} alt={product.title} />

      <div className="card-content">
        <div className="card-details">
          <h3>{product.title}</h3>
          <span className={`badge ${product.stock > 0 ? 'in-stock' : 'out-stock'}`}>
            {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>

        <p>{product.category}</p>

        <div className="card-details">
          <span><strong>{formattedPrice}</strong></span>
          <span>⭐ {product.rating}</span>
        </div>

        <button
          onClick={() => addToCart(product)}
          disabled={product.stock === 0}
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}

export default ProductCard;

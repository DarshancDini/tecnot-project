import { useMemo, useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { CartProvider, useCart } from './Cart';
import { useDebounce } from './useDe';
import { useProducts } from './Products';
import ProductCard from './Card';
import './style.css';

function Header() {
  const { totalItems, message } = useCart();

  return (
    <header className="header">
      <Link to="/" className="brand">
        Product Dashboard
      </Link>

      <nav>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart ({totalItems})</Link>
      </nav>

      {message && <div className="toast">{message}</div>}
    </header>
  );
}

// Home Page
function Home() {
  return (
    <main className="page home-page">
      <div className="hero-card">
        <h1>Product Management Dashboard</h1>
        <p>Browse products, filter by category, sort by price, and manage your cart.</p>
        <Link className="primary-button" to="/products">
          Browse Products
        </Link>
      </div>
    </main>
  );
}

// Products Page
function Products() {
  const { products, loading, error } = useProducts();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('');

  const debouncedSearch = useDebounce(search, 300);

  const categories = useMemo(
    () => ['all', ...new Set(products.map((product) => product.category))],
    [products]
  );

  const displayProducts = useMemo(() => {
    let filtered = products;

    if (debouncedSearch) {
      filtered = filtered.filter((product) =>
        product.title.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }

    if (category !== 'all') {
      filtered = filtered.filter((product) => product.category === category);
    }

    if (sort === 'price-low') {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sort === 'price-high') {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
      filtered = [...filtered].sort((a, b) => b.rating - a.rating);
    }

    return filtered;
  }, [products, debouncedSearch, category, sort]);

  if (loading) {
    return (
      <main className="page">
        <div className="loader" />
        <p>Loading products...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page error-state">
        <h2>Unable to load products</h2>
        <p>{error}</p>
      </main>
    );
  }

  return (
    <main className="page products-page">
      <div className="filters">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((categoryOption) => (
            <option key={categoryOption} value={categoryOption}>
              {categoryOption === 'all' ? 'All Categories' : categoryOption}
            </option>
          ))}
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort By</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Rating: High to Low</option>
        </select>
      </div>

      {displayProducts.length === 0 ? (
        <div className="empty-state">
          <h2>No products match your filters</h2>
          <p>Try changing the search or category filter.</p>
        </div>
      ) : (
        <div className="grid">
          {displayProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}

// Cart Page
function Cart() {
  const { cart, changeQty, removeItem, totalItems, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <main className="page empty-state">
        <h2>Your cart is empty</h2>
        <p>Add products from the catalog to continue.</p>
        <Link className="primary-button" to="/products">
          Browse Products
        </Link>
      </main>
    );
  }

  const currencyFormatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  });

  return (
    <main className="page cart-page">
      <section className="cart-list">
        <h2>Your Cart</h2>
        {cart.map((item) => (
          <div key={item.id} className="cart-row">
            <img src={item.thumbnail} alt={item.title} />
            <div className="cart-item-details">
              <h4>{item.title}</h4>
              <p>{item.category}</p>
              <p>{currencyFormatter.format(item.price)} each</p>
            </div>
            <div className="cart-actions">
              <button onClick={() => changeQty(item.id, item.qty - 1)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => changeQty(item.id, item.qty + 1)}>+</button>
            </div>
            <div className="cart-subtotal">
              {currencyFormatter.format(item.price * item.qty)}
            </div>
            <button className="remove-button" onClick={() => removeItem(item.id)}>
              Remove
            </button>
          </div>
        ))}
      </section>

      <aside className="summary-card">
        <h3>Order Summary</h3>
        <p>Items: {totalItems}</p>
        <p>Subtotal: {currencyFormatter.format(totalPrice)}</p>
        <p className="summary-total">Total: {currencyFormatter.format(totalPrice)}</p>
      </aside>
    </main>
  );
}

// Main App
function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
import CartItem from '../components/CartItem';
import products from '../data/products';
import './Cart.css';

function Cart({ cart, setCart, setPageType }) {
  const cartItems = Object.entries(cart).map(([id, quantity]) => {
    const product = products.find(p => p.id === Number(id));
    return { ...product, quantity };
  }).filter(item => item.id); 

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  if (cartItems.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Your cart is empty</h2>
        <button 
          className="continue-shopping-btn"
          onClick={() => setPageType('tv')}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1>Shopping Cart</h1>
        
        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map(item => (
              <CartItem 
                key={item.id}
                item={item}
                cart={cart}
                setCart={setCart}
              />
            ))}
          </div>

          <div className="order-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="checkout-btn">Proceed to Checkout</button>
            <button 
              className="back-shopping-btn"
              onClick={() => setPageType('tv')}
            >
              Back to Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
import './CartItem.css';

function CartItem({ item, cart, setCart }) {
  const updateQuantity = (newQuantity) => {
    if (newQuantity <= 0) {
      const newCart = { ...cart };
      delete newCart[item.id];
      setCart(newCart);
    } else {
      setCart({
        ...cart,
        [item.id]: newQuantity
      });
    }
  };

  const removeItem = () => {
    const newCart = { ...cart };
    delete newCart[item.id];
    setCart(newCart);
  };

  const itemTotal = item.price * item.quantity;

  return (
    <div className="cart-item">
      <img src={item.images[0]} alt={item.model} className="cart-item-image" />
      
      <div className="cart-item-details">
        <p className="cart-item-brand">{item.make}</p>
        <h4 className="cart-item-model">{item.model}</h4>
        <p className="cart-item-price">${item.price.toLocaleString()}</p>
      </div>

      <div className="cart-item-quantity">
        <button onClick={() => updateQuantity(item.quantity - 1)}>−</button>
        <span>{item.quantity}</span>
        <button onClick={() => updateQuantity(item.quantity + 1)}>+</button>
      </div>

      <div className="cart-item-total">
        ${itemTotal.toLocaleString()}
      </div>

      <button className="cart-item-remove" onClick={removeItem}>
        🗑️
      </button>
    </div>
  );
}

export default CartItem;
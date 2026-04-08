function Cart({ cart, setCart }) {
  const increaseQty = (name) => {
    const updated = cart.map((item) =>
      item.name === name ? { ...item, qty: item.qty + 1 } : item
    );
    setCart(updated);
  };

  const decreaseQty = (name) => {
    const updated = cart
      .map((item) =>
        item.name === name ? { ...item, qty: item.qty - 1 } : item
      )
      .filter((item) => item.qty > 0);

    setCart(updated);
  };

  const removeItem = (name) => {
    const updated = cart.filter((item) => item.name !== name);
    setCart(updated);
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <section className="cart-page">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty. Add something delicious from the home page.</p>
      ) : (
        <div className="cart-list">
          {cart.map((item) => (
            <div key={item.name} className="cart-row">
              <p>
                {item.name} - ₹{item.price} × {item.qty}
              </p>

              <div className="cart-actions">
                <button onClick={() => increaseQty(item.name)}>+</button>
                <button onClick={() => decreaseQty(item.name)}>-</button>
                <button onClick={() => removeItem(item.name)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <h3>Total: ₹{total}</h3>
    </section>
  );
}

export default Cart;
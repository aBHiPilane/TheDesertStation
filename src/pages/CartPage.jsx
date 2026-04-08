import Navbar from "../components/Navbar";
import Cart from "../components/Cart";

function CartPage({ cart, setCart }) {
  return (
    <>
      <Navbar cart={cart} />
      <Cart cart={cart} setCart={setCart} />
    </>
  );
}

export default CartPage;

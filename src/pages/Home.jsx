import Navbar from "../components/Navbar";
import Hero from "../components/Hero";

function Home({ cart, setCart }) {
  return (
    <>
      <Navbar cart={cart} />
      <Hero cart={cart} setCart={setCart} />
    </>
  );
}

export default Home;

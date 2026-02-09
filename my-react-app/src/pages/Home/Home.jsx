import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <h1>Welcome to ShopEase</h1>
        <p>Your one-stop online shopping store</p>
        <Link to="/products" className="shop-btn">
          Shop Now
        </Link>
      </section>
    </div>
  );
};

export default Home;

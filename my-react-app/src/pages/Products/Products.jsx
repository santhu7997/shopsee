import { useEffect, useState } from "react";
import { fetchProducts } from "../../services/api";

import Loader from "../../components/Loader/Loader";
import "./Products.css";
import { useCart } from "../../context/CartContext/CartContext";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, cart } = useCart();

  useEffect(() => {
    fetchProducts()
      .then((data) => setProducts(data || []))
      .finally(() => setLoading(false));
  }, []);

  const getItem = (id) =>
    cart.find((item) => item.id === id);

  if (loading) return <Loader />;

  return (
    <div className="products-page">
      <h2 className="page-title">All Products</h2>

      <div className="products-wrapper">
        <div className="products-grid">
          {products.map((product) => {
            const item = getItem(product.id);

            return (
              <div key={product.id} className="product-card">
                <div className="image-wrapper">
                  <img
                    src={product.image}
                    alt={product.title}
                  />
                </div>

                <div className="product-info">
                  <h3 title={product.title}>
                    {product.title}
                  </h3>

                  <div className="price-row">
                    <span className="price">
                      ₹{product.price}
                    </span>
                    <span className="rating">
                      ⭐ {product.rating?.rate}
                    </span>
                  </div>

                  <button
                    className={item ? "added" : ""}
                    onClick={() => addToCart(product)}
                  >
                    {item
                      ? `Added (Qty: ${item.qty})`
                      : "Add to Cart"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Products;

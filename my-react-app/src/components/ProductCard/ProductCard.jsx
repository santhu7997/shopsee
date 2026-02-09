import "./ProductCard.css";

const ProductCard = ({ product, onAdd }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />
      <h4>{product.title}</h4>
      <p className="price">₹{product.price}</p>
      <button onClick={() => onAdd(product)}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="bg-white p-4 rounded shadow hover:shadow-2xl transition">
      <img src={product.image} alt={product.title} className="h-40 mx-auto mb-4 object-contain" />
      <h2 className="text-sm font-semibold mb-2">{product.title}</h2>
      <p className="text-lg font-bold mb-4">${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;

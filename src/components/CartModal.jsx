const CartModal = ({ cart, removeFromCart, onClose }) => {
  return (
    <div className=" inset-0 bg-black opacity-100 h-100vh fixed  flex justify-center items-center z-50">
      <div className="bg-white w-11/12 max-w-md p-6 rounded shadow-lg relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-600 hover:text-gray-900"
        >
          ✕
        </button>
        <h2 className="text-xl font-bold mb-4">Shopping Cart</h2>
        {cart.length === 0 ? (
          <p className="text-gray-500">No items in the cart.</p>
        ) : (
          <ul className="space-y-4">
            {cart.map(product => (
              <li key={product.id} className="flex items-center space-x-4">
                <img src={product.image} alt={product.title} className="h-16 w-16 object-contain" />
                <div className="flex-1">
                  <p className="font-semibold">{product.title}</p>
                  <p>${product.price}</p>
                </div>
                <button
                  onClick={() => removeFromCart(product.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default CartModal;

import { FaCartShopping } from "react-icons/fa6";

const Navbar = ({ cartCount, onCartClick, onLoginClick, onSignupClick }) => {
  return (
    <nav className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 sticky top-0 shadow-md p-2 flex flex-wrap justify-between items-center ">
      {/* Brand */}
      <img className="w-40 h-30 p-2 " src="./js-logo.png" alt="" />

      {/* Right side buttons */}
      <div className="flex items-center space-x-4">
        {/* Login */}
        <button
          onClick={onLoginClick}
          className="bg-gray-100 text-gray-700 px-4 py-2 rounded hover:bg-gray-300"
        >
          Login
        </button>

        {/* Signup */}
        <button
          onClick={onSignupClick}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Signup
        </button>

        {/* Cart */}
        <button
          onClick={onCartClick}
          className="bg-blue-500 text-white px-8 py-2 rounded hover:bg-blue-600 flex items-center justify-between"
        >
          <FaCartShopping /> <span className="px-0.5"> - </span> {cartCount}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaTrash, FaFrown } from "react-icons/fa";
import { addToCart, removeFromCart } from "../redux/features/cart/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;


  const addToCartHandler = (product, qty) => {
    dispatch(addToCart({ ...product, qty }));
  };


  const removeFromCartHandler = (id) => {
    dispatch(removeFromCart(id));
  };

  const checkoutHandler = () => {
    navigate('/login?redirect=/shipping');
  };
  return (
    <div className="container flex justify-around items-start flex-wrap mx-auto mt-8">
      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center">
          <FaFrown className="h-24 w-24 text-gray-400" />
          <h2 className="text-xl font-semibold">Your cart is empty</h2>
          <Link
            to="/shop"
            className="text-pink-600 hover:underline mt-4"
          >
            Go back to shopping
          </Link>
        </div>
      ) : (
        <div>
          <h1 className="text-2xl font-semibold mb-4">Shopping Cart</h1>

          {cartItems.map((items) =>(
             <div key={items._id} className="flex items-center border-b py-4">
              <div className="w-[5rem] h-[5rem]">
                <img src={items.image} alt={items.name} className="w-full h-full object-cover" />
              </div>

              <div className="ml-4 flex-1">
                <Link to={`/product/${items._id}`} className="text-blue-600 hover:underline">
                  {items.name}
                </Link>


                <div className="mt-2 text-black">
                  {items.brand}
                </div>
                <div className="mt-2 text-black font-bold">
                  ${items.price}
                </div>
              </div>
              <div className="w-24">
                <select className="border border-gray-300 rounded-md p-1"
                 value={items.qty} onChange={(e) => dispatch(addToCartHandler({ ...items, qty: e.target.value }))}>
                {[...Array(items.countInStock).keys()].map((x) => (
                  <option key={x + 1} value={x + 1}>
                    {x + 1}
                  </option>
                ))}
                </select>
              </div>

              <div>
                <button className="text-shadow-red-500 mr-[5rem]" 
                onClick={() => dispatch(removeFromCartHandler(items._id))}>
                  <FaTrash />
                </button>
              </div>
             </div>
          ))}

          <div className="mt-8 w-[40rem]">
             <div className="p-4 border rounded-lg bg-gray-100">
              <h2 className="text-xl font-semibold">
              items Price ({cartItems.reduce((acc, item) => acc + Number(item.qty), 0)}): $
              </h2>

              <div className="text-2xl font-bold text-pink-600">
                {cartItems.reduce((acc, item) => acc + item.price * item.qty, 0).toFixed(2)}
              </div>

              <Link to="/Shipping" className="bg-pink-500 text-white rounded-md px-4 py-2 mt-4" 
              disabled={cartItems.length === 0}

              onClick={checkoutHandler}
              >
                Proceed to Checkout
              </Link>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;

import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import Message from "../../component/Message";
import ProgressSteps from "../../component/ProgressSteps";
import Loader from "../../component/Loader";
import { useCreateOrderMutation } from "../../redux/api/orderApiSlice";
import { clearCartItems } from "../../redux/features/cart/cartSlice";

const PlaceOrder = () => {
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart);
  const [createOrder, { isLoading, error }] = useCreateOrderMutation();

  useEffect(() => {
    if (!cart.shippingAddress.address) {
      navigate("/shipping");
    }
  }, [cart.paymentMethod, cart.shippingAddress.address, navigate]);

  const dispatch = useDispatch();

  const placeOrderHandler = async () => {
    try {
      const res = await createOrder({
        orderItems: cart.cartItems.map((item) => ({
          ...item,
          quantity: item.qty,
        })),
        shippingAddress: cart.shippingAddress,
        paymentMethod: cart.paymentMethod,
        itemsPrice: cart.itemsPrice,
        shippingPrice: cart.shippingPrice,
        taxPrice: cart.taxPrice,
        totalPrice: cart.totalPrice,
      }).unwrap();

      dispatch(clearCartItems());
      navigate(`/order/${res._id}`);
    } catch (error) {
      toast.error(error?.data?.error || error.message || "Something went wrong");
    }
  };

  return (
    <div className="px-4 sm:px-6 lg:px-12">
      <ProgressSteps step1 step2 step3 />

      <div className="max-w-7xl mx-auto mt-10 grid lg:grid-cols-3 gap-8">
        {/* LEFT: Cart Items */}
        <div className="lg:col-span-2">
          {cart.cartItems.length === 0 ? (
            <Message>Your cart is empty</Message>
          ) : (
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <table className="w-full text-sm text-gray-700">
                <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
                  <tr>
                    <th className="px-4 py-3 text-left">Image</th>
                    <th className="px-4 py-3 text-left">Product</th>
                    <th className="px-4 py-3 text-left">Quantity</th>
                    <th className="px-4 py-3 text-left">Price</th>
                    <th className="px-4 py-3 text-left">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.cartItems.map((item, index) => (
                    <tr
                      key={index}
                      className="border-t hover:bg-gray-50 transition"
                    >
                      <td className="px-4 py-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-md"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <Link
                          to={`/product/${item.product}`}
                          className="text-blue-600 hover:underline"
                        >
                          {item.name}
                        </Link>
                      </td>
                      <td className="px-4 py-3">{item.qty}</td>
                      <td className="px-4 py-3">${item.price.toFixed(2)}</td>
                      <td className="px-4 py-3 font-medium">
                        ${(item.qty * item.price).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* RIGHT: Summary */}
        <div className="space-y-6">
          {/* Order Summary Card */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-lg font-semibold text-gray-800 border-b pb-3 mb-4">
              Order Summary
            </h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex justify-between">
                <span>Items</span>
                <span>${cart.itemsPrice}</span>
              </li>
              <li className="flex justify-between">
                <span>Shipping</span>
                <span>${cart.shippingPrice}</span>
              </li>
              <li className="flex justify-between">
                <span>Tax</span>
                <span>${cart.taxPrice}</span>
              </li>
              <li className="flex justify-between text-lg font-bold text-gray-900">
                <span>Total</span>
                <span>${cart.totalPrice}</span>
              </li>
            </ul>

            {error && (
              <Message Variant="danger" className="mt-4">
                {error.data.message}
              </Message>
            )}

            <button
              type="button"
              className="w-full mt-6 bg-pink-600 hover:bg-pink-700 text-white font-semibold py-3 rounded-lg shadow-md transition duration-200 disabled:opacity-50"
              disabled={cart.cartItems.length === 0}
              onClick={placeOrderHandler}
            >
              Place Order
            </button>
            {isLoading && <Loader />}
          </div>

          {/* Shipping Card */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-lg font-semibold text-gray-800 border-b pb-3 mb-4">
              Shipping
            </h2>
            <p className="text-gray-700">
              <strong>Address:</strong> {cart.shippingAddress.address},{" "}
              {cart.shippingAddress.city}, {cart.shippingAddress.postalCode},{" "}
              {cart.shippingAddress.country}
            </p>
          </div>

          {/* Payment Card */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-lg font-semibold text-gray-800 border-b pb-3 mb-4">
              Payment Method
            </h2>
            <p className="text-gray-700">{cart.paymentMethod}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;

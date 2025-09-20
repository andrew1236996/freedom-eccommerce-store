import { useEffect,useState } from "react"
import { useDispatch,useSelector } from "react-redux"
import { useNavigate } from "react-router"
import {
    saveShippingAddress,
    savePaymentMethod,
} from "../../redux/features/cart/cartSlice"
import ProgressSteps from "../../component/ProgressSteps"

const Shipping = () => {

    const cart = useSelector((state) => state.cart);
    const { shippingAddress } = cart;

    const [paymentMethod, setPaymentMethod] = useState("PayPal");
    const [address, setAddress] = useState(shippingAddress.address || "");
    const [city, setCity] = useState(shippingAddress.city || "");
    const [postalCode, setPostalCode] = useState(shippingAddress.postalCode || "");
    const [country, setCountry] = useState(shippingAddress.country || "");

    const dispatch = useDispatch();
    const navigate = useNavigate();


    const submitHandler = (e) => {
        e.preventDefault()


      dispatch(saveShippingAddress({
  address,
  city,
  postalCode,
  country
}))

        dispatch(savePaymentMethod(paymentMethod))
        navigate('/placeOrder')
    }

    useEffect(() => {
        if (!shippingAddress) {
            navigate("/shipping");
        }
    }, [shippingAddress, navigate]);

    return (
        <div className="container mx-auto mt-19">
            {<ProgressSteps step1 step2 />}
          <div className=" flex justify-around items-center flex-wrap">
            <form onSubmit={submitHandler} action="w-[40rem]">
            <h1 className="text-2xl font-bold mb-4">Shipping Address</h1>
            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="address">Address</label>
                <input
                    type="text"
                    placeholder="Enter address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="border border-gray-300 p-2 w-full"
                />
            </div>
             <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="city">City</label>
                <input
                    type="text"
                    placeholder="Enter city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="border border-gray-300 p-2 w-full"
                />
            </div>
            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="postalCode">Postal Code</label>
                <input
                    type="text"
                    placeholder="Enter postal code"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="border border-gray-300 p-2 w-full"
                />
            </div>
            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="country">Country</label>
                <input
                    type="text"
                    placeholder="Enter country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="border border-gray-300 p-2 w-full"
                />
            </div>

              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="country">Select Payment Method</label>
                <div>
                    <input
                        type="radio"
                        name="paymentMethod"
                        value="PayPal"
                        checked={paymentMethod === "PayPal"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="border border-gray-300 "
                    />

                    <span className="ml-2">PayPal or credit card</span>
                </div>
            
            </div>

            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
                Continue
            </button>
            </form>
          </div>

        </div>
    );
}

export default Shipping

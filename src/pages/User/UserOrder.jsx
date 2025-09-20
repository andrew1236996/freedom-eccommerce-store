import Message from "../../component/Message"
import Loader from "../../component/Loader"
import { Link } from "react-router-dom"
import { useGetMyOrdersQuery } from "../../redux/api/orderApiSlice"

const UserOrder = () => {
  const { data: orders, isLoading, error } = useGetMyOrdersQuery();

  console.log("Orders data:", orders);
  console.log("Loading state:", isLoading);
  console.log("Error state:", error);

  return (
    <div className="container mx-auto">
      <h2 className="text-2xl font-semibold mb-4">My Orders</h2>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">
          {error?.data?.error || error.error}
        </Message>
      ) : (
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="py-2 px-4 border">IMAGE</th>
              <th className="py-2 px-4 border">ID</th>
              <th className="py-2 px-4 border">DATE</th>
              <th className="py-2 px-4 border">TOTAL</th>
              <th className="py-2 px-4 border">PAID</th>
              <th className="py-2 px-4 border">DELIVERED</th>
            </tr>
          </thead>
          <tbody>
            {orders?.map((order) => (
              <tr key={order._id}>
                <td>
                  {/* Uncomment if your API returns product images */}
                  {/* <img src={order.orderItems[0].image} alt="order item" className="w-[6rem] mb-5" /> */}
                </td>
                <td>{order._id}</td>
                <td>{order.createdAt}</td>
                <td>{order.totalPrice}</td>
                <td>{order.isPaid ? "Yes" : "No"}</td>
                <td>{order.isDelivered ? "Yes" : "No"}</td>

                <td className="px-2 py-2">
                  <Link to={`/order/${order._id}`}>
                   <button className="bg-pink-400 text-black py-2 px-3">
                   views Details
                   </button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default UserOrder

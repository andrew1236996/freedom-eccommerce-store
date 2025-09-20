
import { Link, useParams } from 'react-router-dom'
import { useGetNewProductsQuery } from '../redux/api/productApiSlice'
import Loader from "../component/Loader"
import Header from "../component/Header"
import Message from '../component/Message'
import Product from "../pages/products/Product"

const Home = () => {
  const { keyword } = useParams()
  const { data, isLoading, error } = useGetNewProductsQuery({ keyword })
console.log("Fetched data (full):", data);

  // 👇 Debugging log
  if (data) {
    console.log("Fetched products:", data.products)
  }

  return (
    <>
      {!keyword && <Header />}

      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">
          {error?.data?.message || error.error}
        </Message>
      ) : (
        <>
          {/* Section Header */}
          <div className="flex justify-between items-center mt-[10rem] ">
            <h1 className="ml-[20rem] text-[3rem]">Special Product</h1>
            <Link
              to="/shop"
              className="bg-pink-600 font-bold rounded-full py-2 px-10 mr-[18rem] text-white"
            >
              Shop
            </Link>
          </div>

         {/* Products Grid */}
        <div className="flex justify-center flex-wrap mt-[2rem]">
          {data?.map((product) => (
            <div key={product._id}>
              <Product product={product} />
            </div>
          ))}
        </div>

        </>
      )}
    </>
  )
}

export default Home

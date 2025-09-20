import { useGetTopProductsQuery } from "../../redux/api/productApiSlice";
import Message from "../../component/Message";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import moment from "moment";
import {
  FaClock,
  FaShoppingCart,
  FaStar,
  FaStore,
} from "react-icons/fa";

const ProductCarousel = () => {
  const { data: products, isLoading, error } = useGetTopProductsQuery();

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <div className="mb-4 xl:block lg:block md:block space-x-10">
      {isLoading ? null : error ? (
        <Message variant="danger">
          {error?.data?.message || error.message}
        </Message>
      ) : (
        <Slider
          {...settings}
          className="xl:w-[50rem] lg:w-[50rem] md:w-[56rem] sm:w-[40rem] sm:block"
        >
          {products?.map((product) => (
            <div key={product._id} className="p-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-[30rem] object-cover rounded-lg"
              />
              <div className="flex justify-between mt-4">
                {/* Left column */}
                <div className="w-1/2 pr-4">
                  <h3 className="text-2xl font-semibold">{product.name}</h3>
                  <p className="text-lg font-bold text-pink-600">
                    ${product.price}
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    {product?.description?.substring(0, 120)}...
                  </p>
                </div>

                
                        {/* Right column */}
            <div className="w-1/2 pl-4">
            <p className="flex items-center mb-2">
                <FaStore className="mr-2 text-gray-600" />
                Brand: {product.brand || "N/A"}
            </p>
            <p className="flex items-center mb-2">
                <FaClock className="mr-2 text-gray-600" />
                Added {moment(product.createdAt).fromNow()}
            </p>
            <p className="flex items-center mb-2">
                <FaStar className="mr-2 text-yellow-500" />
                {product.numReviews} Reviews
            </p>
            <p className="flex items-center mb-2">
                <FaShoppingCart className="mr-2 text-green-600" />
                In Stock: {product.countInStock}
            </p>
            <p className="flex items-center mb-2">
                <FaStar className="mr-2 text-green-600" />
                Rating: {Math.round(product.rating) || 0}
            </p>
            <p className="flex items-center mb-2">
                <FaShoppingCart className="mr-2 text-blue-600" />
                Quantity: {product.quantity || 1}
            </p>
            </div>


              </div>
            </div>
          ))}
        </Slider>
      )}
    </div>
  );
};

export default ProductCarousel;

import { Link } from "react-router-dom";

const Product = ({ product }) => {
  // 👇 Debug the incoming product data
  console.log("Product data:", product);

  return (
    <div className="w-[20rem] ml-[2rem] p-3">
      <div className="relative">
        <img
          src={product.imageUrl || product.image}
 // make sure this is a full URL
          alt={product.name}
          className=" w-[50rem]  rounded h-[30rem]"
        />

        <div className="p-5">
          <Link to={`/product/${product._id}`}>
            <h2 className="flex justify-between items-center">
              <div>
                {product.name}
                <span className="bg-pink-500 text-white text-sm font-medium ml-2 px-2.5 py-0.5 rounded-full">
                  ${product.price}
                </span>
              </div>
            </h2>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Product;

import { Link } from "react-router";
import HeartIcon from "./HeartIcon";

const SmallProduct = ({ product }) => {
  return (
    <div className="w-[20rem] ml-[2rem] p-3">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="h-auto rounded"
        />
        <HeartIcon product={product} />

        <div className="p-5">
          <Link to={`/Product/${product._id}`}>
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

export default SmallProduct;

import { useGetTopProductsQuery } from "../redux/api/productApiSlice";
import Loader from "../component/Loader";
import SmallProduct from "../pages/products/SmallProduct";
import ProductCarousel from "../pages/products/ProductCarousel";

const Header = () => {
  const { data, isLoading, error } = useGetTopProductsQuery();

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-40">
        <p className="text-red-500 font-semibold">
          Failed to load products. Please try again later.
        </p>
      </div>
    );
  }

  return (
    <div className="flex justify-center">
      <div className="hidden xl:block">
        <div className="grid grid-cols-2 gap-6">
          {data?.map((product) => (
            <SmallProduct key={product._id} product={product} />
          ))}
        </div>
      </div>
       <ProductCarousel/>
    </div>
  );
};

export default Header;

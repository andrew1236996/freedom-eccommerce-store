import { useState } from "react";
import { useNavigate } from "react-router";
import {
  useCreateProductMutation,
  useUploadProductImageMutation,
} from "../../redux/api/productApiSlice";
import { useFetchCategoriesQuery } from "../../redux/api/categoryApiSlice";
import { toast } from "react-toastify";
import AdminMenu from "./AdminMenu";

const ProductList = () => {
  // States
  const [image, setImage] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [brand, setBrand] = useState("");
  const [stock, setStock] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();
   try{
   const productData = new FormData()
   productData.append("image", image);
    productData.append("name", name);
     productData.append("description", description);
      productData.append("price", price);
       productData.append("category", category);
        productData.append("quantity", quantity);
         productData.append("brand", brand);
          productData.append("countInStock", stock);

          const {data} = await createProduct(productData)

          if(data.error){
            toast.error('product created failed.try again');
          }else{
            toast.success(`${data.name} is created`);
            navigate("/")
          }
   }catch(error){
    console.error(error);
    toast.error('product created failed.try again')
   }
  
  }
  // RTK Query hooks
  const [uploadProductImage] = useUploadProductImageMutation();
  const [createProduct] = useCreateProductMutation();
  const { data: categories } = useFetchCategoriesQuery();


  const uploadFileHandler = async (e) => {
  const formData = new FormData();
  formData.append("image", e.target.files[0]); // ✅ match Multer
  try {
    const res = await uploadProductImage(formData).unwrap();
    toast.success(res.message || "Image uploaded successfully");
    setImage(res.image);
    setImageUrl(res.image);
  } catch (error) {
    toast.error(error?.data?.message || error.error);
  }
};


  return (
    <div className="container xl:mx-[9rem] sm:mx-[0]">
      <div className="flex flex-col md:flex-row">
        <AdminMenu/>
        <div className="md:w-3/4 p-3">
          <h2 className="h-12 font-bold text-lg">Create Product</h2>

          {imageUrl && (
            <div className="text-center">
              <img
                src={imageUrl}
                alt="product"
                className="block mx-auto max-h-[200px]"
              />
            </div>
          )}

          <div className="mb-3">
            <label className="border text-black px-4 block w-full text-center rounded-lg cursor-pointer font-bold py-11">
              {image ? image.name : "upload image"}
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={uploadFileHandler}
                className={!image ? "hidden" : "text-black"}
              />
            </label>
          </div>

          <div className="p-3">
            <div className="flex flex-wrap">
              <div className="one">
                <label htmlFor="name">Name</label> <br />
                <input
                  type="text"
                  className="p-4 mb-3 w-[30rem] border rounded-lg bg-white text-black"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="two ml-10">
                <label htmlFor="price">Price</label> <br />
                <input
                  type="number"
                  className="p-4 mb-3 w-[30rem] border rounded-lg bg-white text-black"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap">
            <div className="one">
              <label htmlFor="Quantity">Quantity</label> <br />
              <input
                type="text"
                className="p-4 mb-3 w-[30rem] border rounded-lg bg-white text-black"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>

            <div className="two ml-10">
              <label htmlFor="Brand">Brand</label> <br />
              <input
                type="text"
                className="p-4 mb-3 w-[30rem] border rounded-lg bg-white text-black"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
              />
            </div>
          </div>

          <label htmlFor="" className="my-5">Description</label>
          <textarea type="text" className="p-2 mb-3 bg-white border rounded-lg w-[95%] text-black"
           value={description}
           onChange={(e) => setDescription(e.target.value)}
          ></textarea>

          <div className="flex justify-between">
           <div>
            <label htmlFor="name block">count in stock</label> <br />
            <input type="text" className="p-4 mb-3 w-[30rem] border rounded-lg bg-white  text-black"
             value={stock}
            onChange={(e) => setStock(e.target.value)}
            />
           </div>

            <div>
            <label htmlFor="name block">category</label> <br />
            <select
              placeholder="choose category"
              className="p-4 mb-3 w-[30rem] border rounded-lg bg-white  text-black"
              onChange={(e) => setCategory(e.target.value)}
              value={category}
            >
              <option value="">Choose category</option>
              {categories &&
                categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
            </select>
           </div>
          </div>
          <button onClick={handleSubmit} className="py-4 px-10 mt-5 rounded-lg text-lg font-bold bg-pink-600">
            submite
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductList;

import React, { useState } from 'react';
import { toast } from 'react-toastify';

import {
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useFetchCategoriesQuery,
} from "../../redux/api/categoryApiSlice";

import Modal from '../../component/Modal';

import CategoryForm from "../../component/CategoryForm"; // ✅ make sure you import this if it's in same folder
import AdminMenu from './AdminMenu';

const CategoryList = () => {
  const { data: categories } = useFetchCategoriesQuery();
  const [name, setName] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [updatingName, setUpdatingName] = useState("");
  const [modalVisible, setModalVisible] = useState(false);

  const [createCategory] = useCreateCategoryMutation();
  const [updateCategory] = useUpdateCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();

  console.log(categories);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name) {
      toast.error("Category name is required");
      return;
    }
    try {
      await createCategory({ name }).unwrap();
      toast.success("Category created successfully");
      setName("");
    } catch (err) {
      toast.error(err?.data?.message || "Failed to create category");
    }
  };


  const handleUpdateCategory = async(e) => {
    e.preventDefault();
    // Add your update logic here, for example:
    if (!updatingName) {
      toast.error("Category name is required");
      return;
    }
    try {
      const result = await updateCategory({ id: selectedCategory._id, name: updatingName }).unwrap();
      toast.success("Category updated successfully");
      setModalVisible(false);

      if(result.error){
       toast.error(result.error.message);

      }else{
        toast.success(`${result.name} is updated`);
        setSelectedCategory(null)
        setUpdatingName("")
        setModalVisible("false")
      }
    } catch (err) {
      toast.error(err?.data?.message || "Failed to update category");
    }
  }

 const handleDeleteCategory = async (e) => {
    e.preventDefault();
    try {
      await deleteCategory(selectedCategory._id).unwrap();
      toast.success("Category deleted successfully");
      setSelectedCategory(null);
      setUpdatingName("");
      setModalVisible(false);
    } catch (err) {
      toast.error(err?.data?.message || "Failed to delete category");
    }
  };
  return (
    <div className="ml-[10rem] flex flex-col md:flex-row">
      <AdminMenu/>
      <div className="md:w-3/4 p-3">
        <div className="h-12">
          <h1>Manage Categories</h1>
        </div>

        {/* ✅ Use handleCreate, not createCategory directly */}
        <CategoryForm value={name} setValue={setName} handleSubmit={handleCreate} />

        <br />
        <hr />

        <div className="flex flex-wrap mt-4">
          {categories?.map((category) => (
            <div key={category._id}>
              <button
                className="bg-gray-200 text-black py-2 px-4 rounded-lg m-2
                           hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500"
                onClick={() => {
                  setSelectedCategory(category);
                  setUpdatingName(category.name);
                  setModalVisible(true);
                }}
              >
                {category.name}
              </button>
            </div>
          ))}
        </div>

       <Modal isOpen={modalVisible} onClose={() => setModalVisible(false)}>
        <CategoryForm
          value={updatingName}
          setValue={value => setUpdatingName(value)}
          handleSubmit={handleUpdateCategory}
          button="Update"
           handleDelete={handleDeleteCategory}
        />
       </Modal>
      </div>
    </div>
  );
};

export default CategoryList;

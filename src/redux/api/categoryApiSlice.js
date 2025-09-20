import { apiSlice } from "./apiSlice";
import { CATEGORY_URL } from "../constants";

export const categoriesApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        createCategory: builder.mutation({
            query: (newCategory) => ({
                url: `${CATEGORY_URL}`,
                method: 'POST',
                body: newCategory
            })
        }),

        updateCategory: builder.mutation({
            query: ({ id, ...updatedCategory }) => ({
                url: `${CATEGORY_URL}/${id}`,
                method: 'PUT',
                body: updatedCategory
            })
        }),

        deleteCategory: builder.mutation({
            query: (id) => ({
                url: `${CATEGORY_URL}/${id}`,
                method: 'DELETE',
            })
        }),

        fetchCategories: builder.query({
            query: () => ({
                url: `${CATEGORY_URL}/categories`,
                method: 'GET',
            })
        }),
})
})
export const {
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useFetchCategoriesQuery,
} = categoriesApiSlice;
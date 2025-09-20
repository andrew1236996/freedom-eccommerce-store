import { apiSlice } from "./apiSlice";
import { USERS_URL } from "../constants";

// import { logout } from "../features/authSlice";

export const usersApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
  login: builder.mutation({
      query: (data) => ({
          url: `${USERS_URL}/loginUser`,
          method: 'POST',
          body: data
      }),   
  }),

   logout: builder.mutation({
      query: () => ({
        url: `${USERS_URL}/logout`,
        method: 'POST',
      }),
    }),

    register: builder.mutation({
      query: (data) => ({
        url: `${USERS_URL}`,
        method: 'POST',
        body: data,
      }),
    }),

   profile: builder.mutation({
  query: (data) => ({
    url: `${USERS_URL}/profiles`, // Changed from updateCurrentUserProfiles to profiles
    method: 'PUT',
    body: data,
    credentials: 'include' // Add this for authentication
  }),
}),

getUsers: builder.query({ // Changed from getUser to getUsers
  query: () => ({
    url: `${USERS_URL}`,
    credentials: 'include', // Add this for authentication
  }),
  providesTags: ['Users'],
  keepUnusedDataFor: 5 * 60,
}),

deleteUser: builder.mutation({
  query: (userId) => ({
    url: `${USERS_URL}/${userId}`,
    method: 'DELETE',
  })
}),

getUsersDetails: builder.query({
  query: (userId) => ({
    url: `${USERS_URL}/${userId}`,
  }),
  keepUnusedDataFor: 5 * 60,
}),
UpdateUser: builder.mutation({
  query: ({ userId, ...data }) => ({
    url: `${USERS_URL}/${userId}`,
    method: 'PUT',
    body: data,
  }),
  invalidatesTags: ['Users'],
}),

  }),
});

export const { useLoginMutation, useLogoutMutation ,
  useRegisterMutation , useProfileMutation , useGetUsersDetailsQuery , useUpdateUserMutation , useDeleteUserMutation ,useGetUsersQuery} = usersApiSlice;
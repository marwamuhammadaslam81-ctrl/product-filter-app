import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"; // 1. Check this path!

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com' }),
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: () => '/products',
    }),
  }),
});

// Auto-generated hook ka naam endpoints ke naam se banta hai
export const { useGetProductsQuery } = apiSlice;
import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "../services/apiSlice";


export const store = configureStore({
    reducer:{
        [apiSlice.reducerPath]: apiSlice.reducer,
    },

    middleware:(getDefaultMiddleWare) =>
        getDefaultMiddleWare().concat(apiSlice.middleware)
})
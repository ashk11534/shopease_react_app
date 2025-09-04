import { configureStore, createSlice } from "@reduxjs/toolkit";
import { products } from "../dummyDB";

const productsSlice = createSlice({
    name: 'products',
    initialState: {productsList: products},
    reducers: {
        searchProducts: (state, action) => {
            if(action.payload === ""){
                state.productsList = products
            }
            
            else{
                state.productsList = state.productsList.filter(product => product.productName.includes(action.payload))
            }
            
        }
    }
})

const shopEaseStore = configureStore({
    reducer: {products: productsSlice.reducer}
})

export const productsSliceActions = productsSlice.actions;

export default shopEaseStore;
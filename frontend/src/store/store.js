import { configureStore } from "@reduxjs/toolkit";

import authSlice from "./auth-slice";
import planReducer from './admin/index';

const store = configureStore({
    reducer:{
        auth:authSlice,
        plan:planReducer,
      
    }
});
export default store;
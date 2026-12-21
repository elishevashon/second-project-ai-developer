import { configureStore } from "@reduxjs/toolkit"
import recipe from "./recipeReducer"
import user from "./userReducer"
import flag from "./flagReducer"
export const mystore=configureStore
({reducer:{myrecipe:recipe, myuser:user, myflag:flag}})
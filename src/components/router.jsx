import { Route, Routes } from "react-router-dom"
import { Home } from "./home"
import { Login } from "./login"
import { Addrecipe } from "./add-recipe"
import { Signin } from "./signin"
import { Favorites } from "./favorites"
import { Moreinformation } from "./moreinformation"
import { Addingredient } from "./addIngredient"

export const Router=()=>{
    return <Routes>
        <Route path="home" element={<Home></Home>}></Route>
        <Route path="login" element={<Login></Login>}> </Route>
        <Route path="addrecipe" element={<Addrecipe></Addrecipe>}></Route>
        <Route path="signin" element={<Signin></Signin>}></Route>
        <Route path="favorites" element={<Favorites></Favorites>}></Route>
        <Route path="moreinfo" element={<Moreinformation></Moreinformation>}></Route>
        <Route path="addingredient" element={<Addingredient></Addingredient>}></Route>
    </Routes>
}
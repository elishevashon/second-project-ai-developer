import { useDispatch, useSelector } from "react-redux"
import { add_f } from "../reducers/userReducer"
import { useState } from "react"
import { delete_r } from "../reducers/recipeReducer"

export const Home = () => {
   const recipes = useSelector(x => x.myrecipe.arr_recipe)
   let user = useSelector(k => k.myflag.name)
   let flag = useSelector(j => j.myflag.flag)
   let code = useSelector(h => h.myflag.code)
   let is_m=useSelector(i=>i.myflag.is_manager)
   let d = useDispatch()
   const[newArr, setnewArr]=useState(recipes)
const f1=(code)=>{
setnewArr(recipes.filter((item) => item.code !== code))
d(delete_r(code))

}
   return <>
      {flag && <h1>Hi, {user} 👋</h1>}
      <table border={2}>
         <thead>
            <tr> <th>name</th>
               <th>picture</th>
               < th>level</th></tr>
         </thead>
         <tbody>
            {newArr.map(x => (
               <tr key={x.code}> <td>{x.name}</td>
                  <td><img src={x.img}
                     style={{ width: "290px", height: "180px", objectFit: "cover" }} alt="img"></img></td>
                  <td>{x.level}</td>
                  {flag && <td><button onClick={() => d(add_f({ userId: code, recipeId: x.code }))}>add to favorites</button></td>}
                  {(code===x.user_code ||is_m) && <td><button onClick={()=>f1(x.code)} className="danger">delete</button></td>}

                  </tr>
            ))}

         </tbody>
      </table>
   </>
}
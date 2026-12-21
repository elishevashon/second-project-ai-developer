import { useSelector } from "react-redux"

export const Favorites = () => {
    let user_password = useSelector(k => k.myflag.code)
    let recipes=useSelector(j=>j.myrecipe.arr_recipe)
    const arr = useSelector(x => x.myuser.arr_user)
    const user = arr.find((d) => String(d.code) === String(user_password));
    const favRecipes = recipes.filter((r) => user.fav_rec.includes(r.code));
    if (!user) {
    return <p>Please log in to see your favorites.</p>;
  }

 
    return <>
    <table border={2}>
           <thead>
               <tr> <th>name</th>
               <th>picture</th>
              < th>level</th></tr>
           </thead>
           <tbody>
            {favRecipes.map(x=>(
               <tr key={x.name}> <td>{x.name}</td>
               <td><img src={x.img} 
                style={{ width: "290px", height: "180px", objectFit: "cover" }} alt="img"></img></td>
               <td>{x.level}</td>
               </tr>
            ))}
            
           </tbody> 
       </table>  
    </>

}
import { useSelector } from "react-redux"

export const Moreinformation=()=>{
       const recipes = useSelector(x => x.myrecipe.arr_recipe)
        return <>
             <table border={2}>
                <thead>
                   <tr> <th>name</th>
                   <th>description</th>
                      <th>picture</th>
                      < th>level</th>
                      <th>amount</th>
                      <th>time</th>
                      <th>type</th>
                      <th>ingredients</th>
                      <th>instructions</th>
                      </tr>
                </thead>
                <tbody>
                   {recipes.map(x => (
                      <tr key={x.code}> <td>{x.name}</td>
                      <td>{x.desc}</td>
                      
                         <td><img src={x.img}
                            style={{ width: "290px", height: "180px", objectFit: "cover" }} alt="img"></img></td>
                         <td>{x.level}</td>
                        <td>{x.amount}</td>
                        <td>{x.time}</td>
                        <td>{x.type}</td>
                        <td>{x.ingredients.map(k=>(<ul key={k.name}><li>{k.amount}___
                        {k.name}</li> </ul>)) }</td>
                        <td>{x.instructions}</td>
       
                         </tr>
                   ))}
       
                </tbody>
             </table>
          </>

}
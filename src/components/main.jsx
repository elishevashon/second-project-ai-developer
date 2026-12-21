import { useSelector } from "react-redux"
import { Link } from "react-router-dom"

export const Main=()=>{
  let flag= useSelector(k=>k.myflag.flag)

    return <nav><ul style={{listStyle: "none"}}>
       
       <li>  <Link to="home">Home</Link> </li>
      <li> <Link to="login">Log in</Link></li> 
      <li><Link to="moreinfo">More Information</Link></li>
       {flag &&<li><Link to="addrecipe">Add Recipe</Link></li>}
       {flag&& <li> <Link to="favorites">Favorites</Link></li>} 
       </ul></nav>
}
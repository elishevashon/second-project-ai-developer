import { useDispatch, useSelector } from "react-redux"
import { c_name, c_password, change } from "../reducers/flagReducer"
import { useState } from "react"
import { add } from "../reducers/userReducer"
import { useNavigate } from "react-router-dom"

export const Signin = () => {


  let d = useDispatch()
  const [user, setuser] = useState({})
  const arr = useSelector(x => x.myuser.arr_user)
  const [error, seterror] = useState("")
  const mynavigate = useNavigate()
  const newCode = String(Math.max(0, ...arr.map(u => Number(u.code))) + 1)

  const f1 = () => {
    if (!user.name || !user.email || !user.password) {
      seterror("Please fill in all the fields")
      return
    }
    if (arr.some(u => u.email === user.email)) {
      seterror("This email is already registered")
      return
    }

    d(add(user))
    d(c_name(user.name))
    d(change())
    d(c_password(newCode))
    mynavigate('/home')
  }
  return <>
    <input type="text" placeholder="Enter username" onChange={(e) => setuser({ ...user, name: e.target.value })}></input> <br></br>
    <input type="email" placeholder="Enter email" onChange={(e) => setuser({ ...user, email: e.target.value })}></input> <br></br>
    <input type="password" placeholder="Enter password" onChange={(e) => setuser({ ...user, password: e.target.value })}></input> <br></br>
    <button onClick={() => f1()}> Send</button>
{error && <p>{error}</p>}
  </>
}
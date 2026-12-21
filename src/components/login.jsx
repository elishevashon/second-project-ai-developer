import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link, useNavigate } from "react-router-dom"
import { c_manager, c_name, c_password, change } from "../reducers/flagReducer"

export const Login = () => {
    const [user, setuser] = useState({})
    const arr = useSelector(x => x.myuser.arr_user)
    const mynavigate = useNavigate()
    let d = useDispatch()
    const f1 = () => {
        const found_user = arr.find((x) => x.email === user.email && String(x.password) === user.password);

        // eslint-disable-next-line
        if (found_user != undefined) {
            d(change())
            d(c_name(found_user.name))
            d(c_password(found_user.code))
            if(found_user.manager)
                d(c_manager())
            mynavigate('/home')
        }

        else
            mynavigate('/signin')
    }

    return <>
        <input type="email" placeholder="enter email" onChange={(e) => setuser({ ...user, email: e.target.value })}></input>
        <input type="password" placeholder="enter password" onChange={(e) => setuser({ ...user, password: e.target.value })}></input>
        <button onClick={() => f1()}>send</button>
        <br></br>
        <Link to='/signin'>sign in</Link>

    </>
}
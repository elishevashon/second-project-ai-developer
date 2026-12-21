import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { add_ingredient, submit_recipe } from "../reducers/recipeReducer"
import { useNavigate } from "react-router-dom"

export const Addingredient = () => {
    let d = useDispatch()
    const nav = useNavigate()
    const code = useSelector((k) => k.myflag.code)
    const draft = useSelector((k) => k.myrecipe.draft)

    const [ingName, setingname] = useState("")
    const [ingAmount, setingamount] = useState("")

    const addOne = () => {
        if (!ingName || !ingAmount) return;
        d(add_ingredient({ name: ingName, amount: Number(ingAmount) }))
        setingname("")
        setingamount("")
    }

    const finish = () => {
        d(submit_recipe(code))
        nav('/home')
    }



    return <>
        <input type="text" placeholder="enter ingredient" value={ingName}  onChange={(e) => setingname(e.target.value)}></input> <br></br>
        <input type="number" placeholder="enter amount" value={ingAmount} onChange={(e) => setingamount(e.target.value)}></input><br></br>
        <button onClick={() => addOne()}>send</button>
        <ul>
            {draft.ingredients.map((i, idx) => (
                <li key={idx}>{i.name} - {i.amount}</li>
            ))}
        </ul>
        <button onClick={() => finish()}>finish</button>
    </>
}
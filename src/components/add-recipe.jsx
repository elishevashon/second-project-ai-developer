import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { set_draft_info, submit_recipe } from "../reducers/recipeReducer"

export const Addrecipe = () => {
    const mynavigate = useNavigate()
    const d = useDispatch()
    const code = useSelector(k => k.myflag.code)
    const draft = useSelector(k => k.myrecipe.draft)
    const [recipe, setrecipe] = useState(draft)

    const saveInfo = () => {
        const { ingredients, ...info } = recipe
        d(set_draft_info({ ...info, level: Number(info.level), time: Number(info.time) }))
    }

    const goToIngredients = () => {
        saveInfo()
        mynavigate('/addingredient')
    }

    const send = () => {
        if (!recipe.name) return
        saveInfo()
        d(submit_recipe(code))
        mynavigate('/home')
    }
    return <>
        <input type="text" placeholder="Enter code" onChange={(e) => setrecipe({ ...recipe, code: e.target.value })}></input> <br></br>
        <input type="text" placeholder="Enter recipe name" onChange={(e) => setrecipe({ ...recipe, name: e.target.value })}></input> <br></br>
        <input type="text" placeholder="Description" onChange={(e) => setrecipe({ ...recipe, desc: e.target.value })}></input> <br></br>
        <input type="text" placeholder="Image name" onChange={(e) => setrecipe({ ...recipe, img: e.target.value })}></input> <br></br>
        <input type="text" placeholder="Servings " onChange={(e) => setrecipe({ ...recipe, amount: e.target.value })}></input> <br></br>
        <input type="number" placeholder="Time (in minutes)" onChange={(e) => setrecipe({ ...recipe, time: e.target.value })}></input> <br></br>
        <input type="text" placeholder="Type" onChange={(e) => setrecipe({ ...recipe, type: e.target.value })}></input> <br></br>
        <input type="number" placeholder="level 1-10" onChange={(e) => setrecipe({ ...recipe, level: e.target.value })}></input> <br></br>
        <input type="text" placeholder="Instructions" onChange={(e) => setrecipe({ ...recipe, instructions: e.target.value })}></input> <br></br>
        <input type="text" placeholder="User code" onChange={(e) => setrecipe({ ...recipe, user_code: e.target.value })}></input><br></br>
        <button onClick={() => goToIngredients()}>add ingredient</button>
        <button onClick={() => send()}>Send</button>    </>

}
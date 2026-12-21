import { createSlice } from "@reduxjs/toolkit"
const emptyDraft = {
  name: "",
  desc: "",
  level: 1,
  amount: "",
  time: 0,
  img: "",
  type: "",
  ingredients: [],
  instructions: "",
};
const recipes = {
    arr_recipe: [
        {
            code: "1111",
            name: "yummy cake",
            desc: "sponge cake",
            level: 5,
            amount: "1 cake",
            time: 30,
            img: "image1.jpeg",
            type: "פרווה",
            ingredients: [{ name: "flour", amount: 2 }, { name: "sugar", amount: 2 }, { name: "oil", amount: 3 / 4 }, { name: "baking powder", amount: 1 }, { name: "vanilla sugar", amount: 1 }, { name: "eggs", amount: 6 }],
            instructions: "",
            user_code: "1111"
        },
        {
            code: "2222",
            name: "chocolate chip cookies",
            desc: "classic chocolate chip cookies",
            level: 5,
            amount: "12 cookies",
            time: 30,
            img: "image2.jpeg",
            type: "חלבי",
            ingredients: [{ name: "butter", amount: 1 }, { name: "brown sugar", amount: 1 }, { name: "shite sugar", amount: 1 / 2 }, { name: "eggs", amount: 2 }, { name: "vanilla extract", amount: 2 }, { name: "flour", amount: 11 / 4 }, { name: "baking soda", amount: 1 }, { name: "baking powder", amount: 1 / 2 }, { name: "chocolate chips", amount: 2 }],
            instructions: "",
            user_code: "1111"
        },

        {
            code: "3333",
            name: "vanilla berry cake",
            desc: "Vanilla Berry Layer Cake",
            level: 9,
            amount: "1 cake",
            time: 45,
            img: "image3.jpeg",
            type: "פרווה",
            ingredients: [{ name: "flour", amount: 7 / 2 }, { name: "baking powder", amount: 9 / 4 }, { name: "butter", amount: 3 / 4 }, { name: "sugar", amount: 7 / 4 }, { name: "eggs", amount: 3 }, { name: "vanilla extract", amount: 1 }, { name: "milk", amount: 1 }],
            instructions: "",
            user_code: "2222"

        },
        {
            code: "4444",
            name: "vanilla berry cake",
            desc: "Vanilla Berry Layer Cake",
            level: 9,
            amount: "1 cake",
            time: 45,
            img: "image4.jpeg",
            type: "חלבי",
            ingredients: [{ name: "butter", amount: 1 }, { name: "brown sugar", amount: 1 }, { name: "white sugar", amount: 1 / 2 }, { name: "eggs", amount: 2 }, {
                name: "vanilla extract", amount: 2
            }, { name: "flour", amount: 3 / 2 }, { name: "baking soda", amount: 1 }, { name: "oats", amount: 3 }, { name: "raisins", amount: 3 / 2 }],
            instructions: "",
            user_code: ""
        },
        {
            code: "5555",
            name: "vanilla berry cake",
            desc: "Vanilla Berry Layer Cake",
            level: 9,
            amount: "1 cake",
            time: 45,
            img: "image5.jpeg",
            type: "חלבי",
            ingredients: [{ name: "butter", amount: 1 }, { name: "brown sugar", amount: 1 }, { name: "white sugar", amount: 1 / 2 }, { name: "eggs", amount: 2 }, {
                name: "vanilla extract", amount: 2
            }, { name: "flour", amount: 3 / 2 }, { name: "baking soda", amount: 1 }, { name: "oats", amount: 3 }, { name: "raisins", amount: 3 / 2 }],
            instructions: "",
            user_code: ""

        }],   draft: emptyDraft

}
export const RecipeSlice = createSlice({ name: 'recipe', initialState: recipes, reducers: {
    delete_r:(state, action)=>{
        state.arr_recipe = state.arr_recipe.filter(
    (r) => r.code !== action.payload)
    },
    set_draft_info: (state, action) => {
      state.draft = { ...state.draft, ...action.payload };
    },

    add_ingredient: (state, action) => {
      state.draft.ingredients.push(action.payload);
    },

   submit_recipe: (state, action) => {
      state.arr_recipe.push({
        ...state.draft,
        code: String(Date.now()),
        user_code: action.payload,   
      });
      state.draft = emptyDraft;
    }
} })
export const {delete_r, set_draft_info, add_ingredient,submit_recipe } = RecipeSlice.actions
export default RecipeSlice.reducer
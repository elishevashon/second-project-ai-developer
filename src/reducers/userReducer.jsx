import { createSlice } from "@reduxjs/toolkit"

const users = {
    arr_user: [
        {
            code: "1111",
            name: "avigail",
            password: 1234,
            address: "beit shemesh",
            phone: "022222222",
            manager: true,
            email: "aaa@gmail.com",
            fav_rec: [
                "1111", "2222"

            ]
        },

        {
            code: "2222",
            name: "user2",
            password: 1111,
            address: "beit shemesh",
            phone: "033333333",
            manager: false,
            email: "bbb@gmail.com",
            fav_rec: [
                "1111", "2222"

            ]
        }, {
            code: "3333",
            name: "user3",
            password: 2222,
            address: "beit shemesh",
            phone: "0555555555",
            manager: false,
            email: "ccc@gmail.com",
            fav_rec: []
        }


    ]
}
export const UserSlice = createSlice({
    name: 'user', initialState: users, reducers: {
        add: (state, action) => {
            state.arr_user.push({ ...action.payload, fav_rec: [], manager: false })
        },
        add_f: (state, action) => {
            const { userId, recipeId } = action.payload;
            const user = state.arr_user.find((u) => u.code === userId);
            if (user && !user.fav_rec.includes(recipeId)) {
                user.fav_rec.push(recipeId);
            }
        }
    }
})
export const { add, add_f } = UserSlice.actions
export default UserSlice.reducer
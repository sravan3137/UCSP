import {createSlice} from '@reduxjs/toolkit';
const userSlice = createSlice({
    name:'user',
    initialState:{
        role:'',
        id:'',
        loading:true,
    },
    reducers:{
        changeRole:(state,action)=>{
            state.role=action.payload.role;
        },
        changeId:(state,action)=>{
            state.id = action.payload.id;
        },
        setLoading:(state,action)=>{
            state.loading=action.payload.loading;
        },
    }
});
export const {changeRole,changeId,setLoading} = userSlice.actions;
export default userSlice.reducer;
import react,{useState,useEffect} from 'react';
import {useNavigate} from 'react-router-dom';
import {changeRole,changeId} from '../../slices/userSlice.js';
import {useSelector,useDispatch} from 'react-redux';
export function AdminDashboard() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const role = useSelector(state=>state.user).role;
    useEffect(()=>{
        const path = sessionStorage.getItem("path") || "";
        if(path!=='') navigate(path);
    },[]);
    
    return (
    <>
        <p>Hi Logged In as Admin</p>
        
    </>);
}





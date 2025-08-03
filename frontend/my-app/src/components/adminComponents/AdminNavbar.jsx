import react,{useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {useDispatch,useSelector} from 'react-redux';
import {changeRole,changeId} from '../../slices/userSlice.js';
import {UserPlus} from "lucide-react";
import {UserCheck} from "lucide-react";
import {Megaphone} from "lucide-react";
import {ChartPie} from "lucide-react";
import {CircleUser} from "lucide-react";
import {Square} from "lucide-react";

export function AdminNavbar({isOpen}) {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const role= JSON.parse(sessionStorage.getItem("formData") || "{}").role;
    const id = useSelector(state=>state.user.id);
    function handleSelect(path){
        sessionStorage.setItem("path",path);
        navigate(path);
    } 
    async function handleLogout() {
        try{
            
            const res = await fetch("http://localhost:4000/user/logout",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json",
                },
                credentials:"include",
                body:JSON.stringify({}),
            });
            const data = await res.json();
            sessionStorage.setItem("loggedIn",false);
            sessionStorage.removeItem("formData");
            dispatch(changeRole({role:''}));
            dispatch(changeId({id:''}));
            sessionStorage.removeItem("id");
            navigate('/register');
           
            
        }catch(e){
            console.log("Error at handleLogout in AdminDashboard.js ",e);
        }
        
    }
    return (
        <>
            <nav className={`sm:flex gap-4  bg-white text-black flex-col h-[100%] transition-all ease-in-out   self-start pt-1 pl-1 w-full h-full z-50 relative`}>
                <Square className="fill-[#00778A] h-12 ml-4 mt-1"/>
                <div className="p-4 flex gap-4  flex-col   ">
                <button className="text-sm sm:text-2xl outline-none hover:outline-2 hover:outline-white rounded-md py-2 focus:outline 
                focus:outline-2 focus:outline-white rounded-md flex flex-row gap-1" onClick={()=>handleSelect('/registerUsers')}>
                    <UserPlus className="text-[#00778A] mt-1"/>{isOpen?<span className="font-inter text-lg mt-1 text-gray-700">Register Users</span>:''}</button>
                    
                    
                    
                <button className="text-sm sm:text-2xl outline-none hover:outline-2 hover:outline-white rounded-md py-2 focus:outline 
                focus:outline-2 focus:outline-white rounded-md flex flex-row gap-1 " onClick={()=>handleSelect('/UserAnalytics')}>
                    <ChartPie className="text-[#00778A] mt-1"/>{isOpen?<span className="font-inter text-lg mt-1 text-gray-700">User Analytics</span>:''}</button> 
                <button className="text-sm sm:text-2xl outline-none hover:outline-2 hover:outline-white rounded-md py-2 focus:outline 
                focus:outline-2 focus:outline-white rounded-md flex flex-row gap-1" onClick={()=>handleSelect('/rolesAndPermissions')}>
                    <UserCheck className="text-[#00778A] mt-1"/>{isOpen?<span className="font-inter text-lg mt-1 text-gray-700">Requests</span>:''}</button>
                <button className="text-sm sm:text-2xl outline-none hover:outline-2 hover:outline-white rounded-md py-2 focus:outline 
                focus:outline-2 focus:outline-white rounded-md flex flex-row gap-1" onClick={()=>handleSelect('/announcements')}>
                    <Megaphone className="text-[#00778A] mt-1"/>{isOpen?<span className="font-inter text-lg mt-1 text-gray-700">Announcements</span>:''}</button>
                <button className="absolute bottom-12">
                    <div className="sm:text-2xl text-black flex flex-row gap-1 flex flex-row m-0 " onClick={()=>navigate('/profile')}>
                        <CircleUser className="text-[#00778A] mt-1"/>{isOpen?<span className="font-inter text-lg mt-1 text-gray-700">{id}</span>:'' }</div>
                </button>
                </div>
            </nav>
        </>
    )
}
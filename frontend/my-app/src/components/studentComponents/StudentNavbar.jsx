import react,{useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {useDispatch,useSelector} from 'react-redux';
import {changeRole,changeId} from '../../slices/userSlice.js';
import {Navigate} from 'react-router-dom';
import profileIcon from '../../assets/profile.png';
import UserIcon from '../../assets/userIcon.svg?react';
import {NotebookPen} from "lucide-react";
import {LayoutDashboard} from "lucide-react";
import {NotebookTabs} from "lucide-react";
import {ClipboardList} from "lucide-react";
import {LaptopMinimalCheck} from "lucide-react";
import {CircleUser} from "lucide-react";
import {Square} from "lucide-react";

export function StudentNavbar({isOpen}) {
    const [isView,setIsView] = useState(false);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    let newAssignments = sessionStorage.getItem("newAssignments") || "0";
    const role= useSelector(state=>state.user.role);
    const id = useSelector(state=>state.user.id);

    if(newAssignments==="0") newAssignments=""; 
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
            if(data.message && (data.message==="Invalid Token" || data.message==="unauthorized")) {
                return <Navigate to="/unauthorised" replace/>
            }
            // sessionStorage.setItem("loggedIn",false);
            // sessionStorage.removeItem("formData");
            dispatch(changeRole({role:''}));
            dispatch(changeId({id:''}));
            // sessionStorage.removeItem("id");
            navigate('/register');
           
            
        }catch(e){
            console.log("Error at handleLogout in FacultyDashboard.js ",e);
        }
    }
    return (
        <>  
            {/* <div className="overflow-hidden flex"> */}
            {/* <nav className="flex flex-col  w-1/5 gap-4 p-4 bg-blue-600 text-white max-w-sm ">
            <div className="relative">
                <button onClick={()=>setIsView(!isView)}>View ▾{isView?<></>:<p>{newAssignments}</p>}</button>
                {isView &&
                     <div className="absolute mt-2 bg-white text-black rounded shadow-md z-10">
                        <button onClick={()=>handleSelect('/viewAttendence')}>Attendence</button> <br/>
                        <button onClick={()=>handleSelect('/viewGrades')}>Grades <p>{newAssignments}</p></button> <br/>
                        <button onClick={()=>handleSelect('/viewAssignments')}>Assignments</button>
                    </div>
                    
                }
            </div>
                <button onClick={()=>handleSelect('/applyServices')}>Services</button>
                <button onClick={()=>handleSelect('/registerComplaint')}>Complaints</button>
                <button className="button-default" onClick={handleLogout}>LogOut</button>
            </nav> */}
            <nav className={`sm:flex gap-4  bg-white text-black flex-col h-[100%] transition-all ease-in-out   self-start pt-1 pl-1 w-full h-full z-50 relative`}>
            <Square className="fill-[#00778A] h-12 ml-4 mt-1"/>
            <div className="p-4 flex gap-4  flex-col   ">
            <button className="text-sm sm:text-2xl outline-none hover:outline-2 hover:outline-white rounded-md py-2 focus:outline 
                focus:outline-2 focus:outline-white rounded-md flex flex-row gap-1" onClick={()=>handleSelect('/StudentDashboard')}>
                    <LayoutDashboard className="text-[#00778A] mt-1"/>
                    {isOpen?<span className="font-inter text-lg mt-1 text-gray-700">Dashboard</span>:''}</button>
            
            {/* <div className="relative">
                
                    <button className="text-sm sm:text-2xl outline-none  rounded-md py-2 " 
                    onClick={()=>{
                        
                        setIsView(!isView);
                        
                    }}>{isOpen?`View▾ ${isView?"":`${newAssignments}`}`:'V'}</button> */}


                {/* {isView  && */}
                    <div className="flex flex-col items-start relative rounded mt-2 border-y-2 border-white ">
                        
                        <button className="text-sm sm:text-2xl outline-none hover:outline-2 hover:outline-white rounded-md py-1 my-1 focus:outline 
                        focus:outline-2 focus:outline-white rounded-md flex flex-row gap-1" onClick={()=>handleSelect('/viewAttendance')}> 
                        <NotebookTabs className="text-[#00778A] mt-1"/> {isOpen?<span className="font-inter text-lg mt-1 text-gray-700">Attendance</span>:''}</button> <br/>
                        <button className="text-sm sm:text-2xl outline-none hover:outline-2 hover:outline-white rounded-md py-1 my-1 focus:outline 
                        focus:outline-2 focus:outline-white rounded-md flex flex-row gap-1" onClick={()=>handleSelect('/viewGrades')}>
                            <ClipboardList className="text-[#00778A] mt-1"/> {isOpen?<span className="font-inter text-lg mt-1 text-gray-700">Grades</span>:''}</button><br/>
                        <button className="text-sm sm:text-2xl outline-none hover:outline-2 hover:outline-white rounded-md py-1 my-1 focus:outline 
                        focus:outline-2 focus:outline-white rounded-md flex flex-row gap-1" onClick={()=>handleSelect('/viewAssignments')}>
                            <NotebookPen className="text-[#00778A] mt-1"/> {isOpen?<span className="font-inter text-lg mt-1 text-gray-700">Assignments <span className="rounded bg-red-400">{newAssignments}</span></span>:''}</button><br/>
                    </div>

                    
                {/* } */}
            {/* </div> */}
                <button className="text-sm sm:text-2xl outline-none hover:outline-2 hover:outline-white rounded-md py-1 focus:outline 
                        focus:outline-2 focus:outline-white rounded-md flex flex-row gap-1" 
                        onClick={()=>navigate('/applyServices')}><LaptopMinimalCheck className="text-[#00778A] mt-1"/>  
                        {isOpen?<span className="font-inter text-lg mt-1 text-gray-700">Services</span>:''}</button>
                <button className="absolute bottom-12">
                <div className="sm:text-2xl text-black flex flex-row gap-1 flex flex-row m-0 " onClick={()=>navigate('/profile')}>
                        <CircleUser className="text-[#00778A] mt-1"/>{isOpen?<span className="font-inter text-lg mt-1 text-gray-700">{id}</span>:'' }</div>
                </button>
            </div>
            </nav>
            {/* </div> */}
        </>
    );
}

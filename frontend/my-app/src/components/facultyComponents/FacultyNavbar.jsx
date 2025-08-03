import react,{useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {useDispatch,useSelector} from 'react-redux';
import {Navigate} from 'react-router-dom';
import {changeRole,changeId} from '../../slices/userSlice.js';
import {Square} from "lucide-react";
import {LayoutDashboard} from "lucide-react";
import {BookOpen} from "lucide-react";
import {SquarePen} from "lucide-react";
import {CircleUser} from "lucide-react";


export function FacultyNavbar({isOpen}) {
    const [isPost,setIsPost] = useState(false);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    console.log("CLA: ",sessionStorage.getItem("clas"));
    const clas = JSON.parse(sessionStorage.getItem("clas") ||"{}");
    const role=useSelector(state=>state.user.role);
    const id = useSelector(state=>state.user.id);

    // const clas ={};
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
            // const newAssignments = JSON.parse(sessionStorage.getItem("newAssignments") || "0");
            // sessionStorage.clear();
            // if(newAssignments!==0) sessionStorage.setItem("newAssignments",newAssignments);
           
            
        }catch(e){
            console.log("Error at handleLogout in FacultyDashboard.js ",e);
        }
    }
    return (
        <>
             
            <nav className={`sm:flex gap-4  bg-white text-black flex-col h-[100%] transition-all ease-in-out   self-start pt-1 pl-1 w-full h-full z-50 relative`}>
            <Square className="fill-[#00778A] h-12 ml-4 mt-1"/>
            <div className="p-4 flex gap-4  flex-col   ">
            <button className="text-sm sm:text-2xl outline-none hover:outline-2 hover:outline-white rounded-md py-2 focus:outline 
                focus:outline-2 focus:outline-white rounded-md flex flex-row gap-1" 
                    onClick={()=>handleSelect('/facultyDashboard')}><LayoutDashboard className="text-[#00778A] mt-1"/>
                {isOpen?<span className="font-inter text-lg mt-1 text-gray-700">Dashboard</span>:''}</button>
            <button className="text-sm sm:text-2xl outline-none hover:outline-2 hover:outline-white rounded-md py-2 focus:outline 
                focus:outline-2 focus:outline-white rounded-md flex flex-row gap-1" onClick={()=>handleSelect('/classes')}><BookOpen className="text-[#00778A] mt-1"/>
                {isOpen?<span className="font-inter text-lg mt-1 text-gray-700">Classes</span>:''}</button>
            <div className="relative">
                <button className="text-sm sm:text-2xl outline-none hover:outline-2 hover:outline-white rounded-md py-2 flex flex-row gap-1 " 
                    onClick={()=>{
                        navigate('/post');
                        
                        
                    }}><SquarePen className="text-[#00778A] mt-1"/>
                    {isOpen?<span className="font-inter text-lg mt-1 text-gray-700">Post</span>:''}</button>
                    


                {isPost && Object.keys(clas).length!==0 &&
                    <div className="relative rounded mt-2 border-y-2 border-white ">
                        
                        <button className="text-sm sm:text-2xl outline-none hover:outline-2 hover:outline-white rounded-md py-2 my-2 focus:outline 
                        focus:outline-2 focus:outline-white rounded-md" onClick={()=>handleSelect(clas!==null?'/postAttendance':'/post')}><span className="font-inter text-lg mt-1 text-gray-700">Attendance</span></button> <br/>
                        <button className="text-sm sm:text-2xl outline-none hover:outline-2 hover:outline-white rounded-md py-2 my-2 focus:outline 
                        focus:outline-2 focus:outline-white rounded-md" onClick={()=>handleSelect(clas!==null?'/postGrades':'/post')}><span className="font-inter text-lg mt-1 text-gray-700">Grades</span></button><br/>
                        <button className="text-sm sm:text-2xl outline-none hover:outline-2 hover:outline-white rounded-md py-2 my-2 focus:outline 
                        focus:outline-2 focus:outline-white rounded-md" onClick={()=>handleSelect(clas!==null?'/postAssignments':'/post')}><span className="font-inter text-lg mt-1 text-gray-700">Assignments</span></button><br/>
                    </div>

                    
                }
            </div>
                <button className="absolute bottom-12">
                    <div className="sm:text-2xl text-black flex flex-row gap-1 flex flex-row m-0 " onClick={()=>navigate('/profile')}>
                        <CircleUser className="text-[#00778A] mt-1"/>{isOpen?<span className="font-inter text-lg mt-1 text-gray-700">{id}</span>:'' }</div>
                </button>
                {/* <button className="text-sm sm:text-2xl outline-none hover:outline-2 hover:outline-white rounded-md py-2 focus:outline 
                        focus:outline-2 focus:outline-white rounded-md" onClick={()=>navigate('/serviceRequests')}>Service Requests</button> */}
            </div>
            </nav>
        </>
    );
}
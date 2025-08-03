import react,{useState} from 'react';
import {useSelector} from 'react-redux';
import profileIcon from '../assets/profile.png';
import {FacultyNavbar} from './facultyComponents/FacultyNavbar.jsx';
import {StudentNavbar} from './studentComponents/StudentNavbar.jsx';
import {AdminNavbar} from './adminComponents/AdminNavbar.jsx';


export function Pbar(){
    const [showNav,setShowNav] = useState(false);
    // const role= JSON.parse(sessionStorage.getItem("formData") || "{}").role;
    const role= useSelector(state=>state.user.role);
    // console.log("ROLE:  ",role);
    return (<>
    
        <div className="bg-gray-700 h-[100%] w-[100%] flex flex-row flex-wrap p-1 justify-center items-center relative" >
        <div className="sm:hidden absolute top-2 left-1 ">
            <button onClick={()=>setShowNav(!showNav)}className="text-white  flex-1  p-2 relative">☰</button>
            {showNav && 
                <div className="flex flex-col bg-gray-700 absolute top-12  border-2 border-black  h-[93vh] w-[40vw] overflow-y-auto">
                    {role==="Faculty" && 
                        <div className="text-white border-white"> <FacultyNavbar/> </div>
                    }
                    {role==="Student" && 
                        <div className="text-white border-white"> <StudentNavbar/> </div>
                    }
                    {role==="Admin" && 
                        <div className="text-white border-white"> <AdminNavbar/> </div>
                    }
                    
                    
                </div>}
        </div>
        <div className="w-[70%] h-[100%] relative flex justify-center items-center">
            <h1 className="text-md sm:text-4xl text-white text-center whitespace-auto mx-auto ">UNIFIED CAMPUS SERVICE PORTAL</h1></div>
            <img src={profileIcon} alt="User Icon" className="sm:w-[11%] sm:h-[62%] h-[60%] w-[12%] md:w-[5%] md:h-[40%] lg:h-[60%] xl:w-[4.5%] rounded-3xl absolute right-2" />
        </div>
    </>);
}
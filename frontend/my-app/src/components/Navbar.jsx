import react,{useState,useEffect} from 'react';
import { useMemo } from 'react';
import {useSelector} from 'react-redux';
import {Outlet} from 'react-router-dom';
import {StudentNavbar} from './studentComponents/StudentNavbar.jsx';
import {FacultyNavbar} from './facultyComponents/FacultyNavbar.jsx';
import {AdminNavbar} from './adminComponents/AdminNavbar.jsx';
import {Pbar} from './Pbar.jsx';
import {PIcon} from './PIcon.jsx';

export function Navbar(){
    // const formData = JSON.parse(sessionStorage.getItem("formData"));
    let role = useSelector(state=>state.user.role);
    const [isOpen,setIsOpen] = useState(false);
    // if(!role) role=formData?.role || '';
    // const loggedIn = sessionStorage.getItem("loggedIn");
    

const Nav = useMemo(() => {
  if (!role) return null;
  if (role === "Student") return <StudentNavbar isOpen={isOpen} />;
  if (role === "Faculty") return <FacultyNavbar isOpen={isOpen} />;
  if (role === "Admin") return <AdminNavbar isOpen={isOpen} />;
  return null;
}, [role, isOpen]);
     return (
        <>
            <div  className="flex flex-row text-center  flex-1 h-screen w-screen    ">
                    {/* <PIcon/> */}
                
                 <div   className={`hidden sm:flex h-full 
                        ${isOpen?'sm:w-[18%] md:w-[13%]':'w-[5%]'} `} onMouseEnter={()=>setIsOpen(true)} onMouseLeave={()=>setIsOpen(false)}>{Nav}</div>
                 {/* {Nav} */}
                <div className={`flex flex-col h-[100%]  w-[100%] ${isOpen?'sm:w-[82%] md:w-[87%]':'sm:w-[95%]'} `}
                       >
                    {/* <div className="flex justify-end h-[10%] sm:h-[12%] "> <Pbar/> </div> */}
                    
                    <div className="flex-1 overflow-y-auto bg-gray-400">
                    <Outlet/>
                    </div>
                    
                </div>
                
            </div>
        </>
     );
}
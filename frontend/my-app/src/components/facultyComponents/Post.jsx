import react,{useEffect,useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {Navigate} from 'react-router-dom';
import {useSelector} from 'react-redux';
import { motion, AnimatePresence } from "framer-motion";
export function Post(){
    const navigate = useNavigate();
    const [clas,setClas] = useState(null);
    const [inde,setInde] = useState(-1);
    const [classes,setClasses] = useState([]);
    const id = useSelector(state=>state.user.id);
    const [showPosts,setShowPosts] = useState(false);
    const [showPanels,setShowPanels] = useState(false);
    function getGetClasses(signal){
        return async(req,res)=>{
            try{
                const res = await fetch('http://localhost:4000/classes/prev',{
                    method:'POST',
                    headers:{
                        "Content-Type":"application/json",
                    },
                    credentials:"include",
                    body:JSON.stringify({id:id}),
                    signal
                });
                console.log(res.status);
                if (!res.ok) throw new Error('Network response was not ok');
                const data = await res.json();
                if(data.message && (data.message==="Invalid Token" || data.message==="unauthorized")) {
                    return <Navigate to="/unauthorised" replace/>
                }
                console.log("Recieved: ",data);
                setClasses(data);
            }catch(e) {
                if(e.name==='AbortError') console.log("Fetch Aborted");
                else console.log("Error at getGetClasses in Classes.jsx ",e);
            }

        }
    }


    useEffect(()=>{

        const controller = new AbortController();
        const signal = controller.signal;
        const getClasses = getGetClasses(signal);
        getClasses();

        return ()=>{
            const path = sessionStorage.getItem("path") || "";
            const newPath = path.substring(0,path.lastIndexOf('/'));
            sessionStorage.setItem("path",newPath);

            controller.abort();
        }
    },[]);
    function handleSelect(clas,inde) {
        setClas(clas);
        setInde(inde);
        console.log("CL: ",clas);

        sessionStorage.setItem("clas",JSON.stringify(clas));
        sessionStorage.setItem("inde",inde);
        setShowPosts(true);
    }
    return (<>
            <div className="relative bg-gray-200 h-screen w-full overflow-hidden">
            <p className="text-3xl p-5 text-black">Select Class</p>
            <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4 overflow-x-hidden overflow-y-auto w-[80%] mx-auto h-[40%]">
            {classes.map((clas,index)=>(
                <div key={index} onClick={()=>{handleSelect(clas,index);setShowPanels(prev=>!prev)}} 
                    className="text-black bg-white rounded-xl shadow p-4 text-center ">
                
                <h2 className="text-lg font-semibold text-gray-800">Subject:{clas.classes.sub}</h2>
                                    <p className="text-sm text-gray-500 ">Section:{clas.classes.sec}</p>
                <br/>
                </div>
            ))}
            </div>
            <div className="absolute bottom-0 w-full h-[60%] overflow-x -hidden flex flex-col md:flex-row justify-evenly items-center ">
        <AnimatePresence>
          {showPanels && showPosts && (
            <>
              {/* Left Slide - Attendance */}
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "tween", duration: 0.4 }}
                className="flex hover:cursor-pointer items-center bg-[#00778A] text-white h-[40%] md:w-[20%] w-[60%] rounded-3xl 
                md:text-2xl text-3xl hover:text-yellow-400"
                onClick={() =>
                  navigate("/postAttendance", { state: { clas, inde } })
                }
              >
                <p className="overflow-hidden text-center w-full">Attendance</p>
              </motion.div>

              {/* Bottom Slide - Grades */}
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "tween", duration: 0.4 }}
                className="flex hover:cursor-pointer items-center bg-[#00778A] text-white h-[40%] md:w-[20%] w-[60%] rounded-3xl 
                md:text-2xl text-3xl hover:text-yellow-400"
                onClick={() =>
                  navigate("/postGrades", { state: { clas, inde } })
                }
              >
                <p className="overflow-hidden text-center w-full">Grades</p>
              </motion.div>

              {/* Right Slide - Assignments */}
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "tween", duration: 0.4 }}
                className="flex hover:cursor-pointer items-center bg-[#00778A] text-white h-[40%] md:w-[20%] w-[60%] rounded-3xl 
                md:text-2xl text-3xl hover:text-yellow-400"
                onClick={() =>
                  navigate("/postAssignments", { state: { clas, inde } })
                }
              >
                <p className="overflow-hidden text-center w-full">
                  Assignments
                </p>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

            {/* {showPosts && 
                <div className="flex flex-col flex-1 md:flex-row gap-4 justify-evenly  items-center h-[60%] overflow-y-auto">
                    <div className="flex hover:cursor-pointer  items-center bg-gray-500 text-white h-[40%] md:w-[22%] w-[60%] rounded-3xl 
                        md:text-2xl text-3xl hover:text-yellow-400" onClick={()=>navigate('/postAttendance',{state:{clas:clas,inde:inde}})}><p className="overflow-hidden text-center w-full">Attendance</p></div>
                    <div className="flex hover:cursor-pointer   items-center bg-gray-500 text-white h-[40%] md:w-[22%] w-[60%] rounded-3xl
                        md:text-2xl text-3xl hover:text-yellow-400" onClick={()=>navigate('/postGrades',{state:{clas:clas,inde:inde}})}><p className="overflow-hidden text-center w-full">Grades</p></div>
                    <div className="flex hover:cursor-pointer my-3 items-center bg-gray-500 text-white h-[40%] md:w-[22%] w-[60%] rounded-3xl
                        md:text-2xl text-3xl hover:text-yellow-400" onClick={()=>navigate('/postAssignments',{state:{clas:clas,inde:inde}})}><p className="overflow-hidden text-center w-full">Assignments</p></div>
                </div>
            } */}
            </div>
    </>);
}
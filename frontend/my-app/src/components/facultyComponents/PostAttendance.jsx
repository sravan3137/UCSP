import react,{useState,useEffect,useRef} from 'react';
import {useSelector} from 'react-redux';
import {Navigate} from 'react-router-dom';
export function PostAttendance(){
    const [classes,setClasses] = useState([]);
    const [attendance,setAttendance] = useState([]);
    const [showAttendance,setShowAttendance] = useState(false);
    const [msg,setMsg] = useState("");
    const workingData= useRef([]);
    const [check,setCheck]= useState(false);
    const id = useSelector(state=>state.user.id);

    const clas = JSON.parse(sessionStorage.getItem("clas") || "{}");
    const inde = JSON.parse(sessionStorage.getItem("inde") || "-1");
    console.log(id);
    function getGetAttendance(signal){
        return async(req,res)=>{
            try{
                const queryInp = {
                    "sub":clas.classes.sub,
                    "sec":clas.classes.sec,
                }
                const selectInp = {
                    id:1,totalClasses:1,attendedClasses:1
                }
                const res = await fetch("http://localhost:4000/faculty/getAttendance",{
                    method:'POST',
                    headers:{
                        "Content-Type":"application/json",
                    },
                    credentials:"include",
                    body:JSON.stringify({queryInp,selectInp}),
                });
                
                console.log("fetch complete");
                let dat = await res.json();
                if(res.status===403) console.log(dat.message);
                if(dat.message && (dat.message==="Invalid Token" || dat.message==="unauthorized")) {
                    return <Navigate to="/unauthorised" replace/>
                }
                if(dat.length!==0) {
                    dat = dat.map((key,index)=>({
                        ...key,
                        check : 0,
                        sub : queryInp.sub,
                        sec : queryInp.sec
                }));
                    workingData.current = dat;
                    console.log(dat);
                    setAttendance(dat);
                    setShowAttendance(true);
                    // setErrorMsg("");
                    console.log("NO ERROR");
                    
                }
                else {
                    setErrorMsg("No students belong to your class, get better");
                }
                console.log("Attendance Data: ",dat);
            }catch(e) {
                console.log("Error at PostAttendance.jsx: ",e);
            }

        }
    }

    
    useEffect(()=>{

        const controller = new AbortController();
        const signal = controller.signal;
        const getAttendance = getGetAttendance(signal);
        getAttendance();

        return ()=>{
            const path = sessionStorage.getItem("path") || "";
            const newPath = path.substring(0,path.lastIndexOf('/'));
            sessionStorage.setItem("path",newPath);

            controller.abort();
        }
    },[]);
    // async function handleSelect(clas) {
    //     try{
    //         console.log("Entered");
    //         setMsg("");
    //         const queryInp = {
    //             "sub":clas.classes.sub,
    //             "sec":clas.classes.sec,
    //         }
    //         const selectInp = {
    //             Student_id:1,totalClasses:1,attendedClasses:1
    //         }
    //         const res = await fetch("http://localhost:4000/faculty/getAttendance",{
    //             method:'POST',
    //             headers:{
    //                 "Content-Type":"application/json",
    //             },
    //             creentials:"include",
    //             body:JSON.stringify({queryInp,selectInp}),
    //         });
    //         console.log("fetch complete");
    //         let dat = await res.json();
    //         if(dat.length!==0) {
    //             dat = dat.map((key,index)=>({
    //                 ...key,
    //                 check : 0,
    //                 sub : queryInp.sub,
    //                 sec : queryInp.sec
    //         }));
    //             workingData.current = dat;
    //             setAttendance(dat);
    //             setShowAttendance(true);
    //             // setErrorMsg("");
    //             console.log("NO ERROR");
                
    //         }
    //         else {
    //             setErrorMsg("No students belong to your class, get better");
    //         }
    //         console.log("Attendance Data: ",dat);
    //     }catch(e) {
    //         console.log("Error at PostAttendance.jsx: ",e);
    //     }
    // }
    async function submitAttendance() {
        try{
            const res = await fetch("http://localhost:4000/faculty/postAttendance",{
                method:'POST',
                headers:{
                    "Content-Type":"application/json",
                },
                credentials:"include",
                body:JSON.stringify({workingData})
            });
            const data = await res.json();
            if(data.message && (data.message==="Invalid Token" || data.message==="unauthorized")) {
                return <Navigate to="/unauthorised" replace/>
            }
            setMsg(data.message);
            setShowAttendance(false);
            workingData.current.forEach(obj=>{
                obj.check=0;
            });
            setTimeout(() => {
                setMsg("");
            }, 2000);
        }catch(e) {
            console.log("Error at submitAttendance in postAttendance.jsx: ",e);
            
        }
    }
    return(
        <>
            <div className="bg-gray-200 text-white h-screen items-center flex-1  flex flex-col  ">
            {/* <p className="text-3xl p-5 text-black">Select Class</p> */}
            
                    <>
                        <h1 className="text-3xl p-5 text-black">Attendance</h1>
                        <div className="bg-white overflow-x-auto sm:rounded-3xl shadow-inner shadow-2xl overflow-hidden shadow-white border-2 border-white sm:max-w-[90%] w-[100%] w-full ">
                        
                        <table className="w-full border-collapse    ">
                            <thead>
                                <tr className="border-b-2 border-white bg-[#00778A]">
                                    <th className="border-r-2 border-white text-sm lg:text-2xl sm:text-md ">Student_id</th>
                                    <th className="border-r-2 border-white text-sm lg:text-2xl sm:text-md ">Total Classes</th>
                                    <th className="border-r-2 border-white text-sm lg:text-2xl sm:text-md ">Attended Classes</th>
                                    <th className="border-r-2 border-white text-sm lg:text-2xl sm:text-md ">
                                        <p className="hidden sm:block">Attendance(%)</p> <p className="sm:hidden ">Attn(%)</p>
                                        </th>
                                    <th className="text-1xl lg:text-2xl sm:text-md">Mark</th>
                                </tr>
                            </thead>
                            <tbody className="">
                                {workingData.current.map((att,index)=>(
                                    <tr key={index}  className={`text-black  border-b hover:bg-gray-50 transition-colors`}>
                                        <td className="border-r-2 border-white text-sm sm:text-1xl py-3">{att.id}</td>
                                        <td className="border-r-2 border-white text-sm sm:text-1xl py-3">{att.totalClasses}</td>
                                        <td className="border-r-2 border-white text-sm sm:text-1xl py-3">{att.attendedClasses}</td>
                                        <td className="border-r-2 border-white text-sm sm:text-1xl py-3">{att.totalClasses!==0?(Math.round((att.attendedClasses * 100 / att.totalClasses) * 100) / 100):(0)}</td>
                                        <td>
                                            <div className="hover:cursor-pointer" onClick={()=>{
                                                workingData.current[index].check= (workingData.current[index].check+1)%2;
                                                setCheck(!check);
                                            }
                                            }>{workingData.current[index].check===1?'✅':'⚪'}</div>     
                                        </td>
                                    </tr>
                                )) }
                            </tbody>
                            
                        </table>
                        
                        </div>
                        <button className="bg-[#00778A] hover:bg-green-500 text-2xl  px-4 m-3 mt-12" onClick={submitAttendance}>Submit</button>
                    </>
                
                <p className="text-green-800 mt-12">{msg}</p>
                </div>

        </>
    );
}
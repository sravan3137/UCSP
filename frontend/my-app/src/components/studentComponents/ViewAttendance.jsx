import react,{useState,useEffect} from 'react';
import {Navigate} from 'react-router-dom';
import {useSelector} from 'react-redux';
export function ViewAttendance(){

    const [attendance,setAttendance] = useState([]);
    const id= useSelector(state=>state.user.id);
    function getGetAttendance(signal){
        return async(req,res)=>{
            try{
                const queryInp = {
                    id:id
                }
                const selectInp = {
                    id:1,sub:1,totalClasses:1,attendedClasses:1
                }
                const res = await fetch("http://localhost:4000/faculty/getAttendance",{
                    method:'POST',
                    headers:{
                        "Content-Type":"application/json"
                    },
                    credentials:"include",
                    signal,
                    body:JSON.stringify({queryInp,selectInp})
                });
                const data = await res.json();
                if(data.message && (data.message==="Invalid Token" || data.message==="unauthorized")) {
                    return <Navigate to="/unauthorised" replace/>
                }
                setAttendance(data);
            }catch(e){
                console.log("ERROR in getGetAttendance at viewAttendance.jsx: ",e);
            }
        }
    }
    useEffect(()=>{
        const controller = new AbortController();
        const signal = controller.signal;
        const getAttendance = getGetAttendance(signal);
        getAttendance();

        return ()=>{
            controller.abort();
            const path = sessionStorage.getItem("path") || "";
            const newPath = path.substring(0,path.lastIndexOf('/'));
            sessionStorage.setItem("path",newPath);

        }
    },[]);

    
    return(
        <>
            {attendance.length!==0 ?
                <>
                    <div className="bg-gray-200 text-white h-screen items-center flex-1  flex flex-col  ">
                        <h1 className="text-3xl p-5 text-black">Attendance</h1>
                        <div className="bg-white overflow-x-auto sm:rounded-3xl shadow-inner shadow-2xl overflow-hidden shadow-white border-2 border-white sm:max-w-[90%] w-[100%] w-full ">

                            <table className="w-full border-collapse ">
                                <thead>
                                    <tr className="border-b-2 border-white bg-[#00778A]">
                                        <th className="border-r-2 border-white text-sm lg:text-2xl sm:text-md ">Subject</th>
                                        <th className="border-r-2 border-white text-sm lg:text-2xl sm:text-md ">Total Classes</th>
                                        <th className="border-r-2 border-white text-sm lg:text-2xl sm:text-md ">Attended Classes</th>
                                        <th className=" text-sm lg:text-2xl sm:text-md ">Attendance(%)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {attendance.map((att,index)=>(
                                        <tr key={index} className={` text-black border-b hover:bg-gray-50 transition-colors`} >
                                            <td className={`border-r-2 border-white text-sm sm:text-1xl py-3 `}>{att.sub}</td>
                                            <td className={`border-r-2 border-white text-sm sm:text-1xl py-3`}>{att.totalClasses}</td>
                                            <td className="border-r-2 border-white text-sm sm:text-1xl py-3">{att.attendedClasses}</td>
                                            <td className="text-sm sm:text-1xl py-3">{att.totalClasses!==0 ? 
                                                Number(((att.attendedClasses*100)/att.totalClasses).toFixed(2)) :
                                                    0 }</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>:
                <></>}
        </>
    );
}
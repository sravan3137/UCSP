import react,{useState,useEffect} from 'react';
import {Navigate} from 'react-router-dom';
import {useSelector} from 'react-redux';
export function ViewGrades(){

    const [grades,setGrades] = useState([]);
    const id= useSelector(state=>state.user.id);
    function getGetGrades(signal){
        return async(req,res)=>{
            try{
                const queryInp = {
                    id:id
                }
                const selectInp = {
                    id:1,sub:1,Grade:1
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
                setGrades(data);
           }catch(e){
                console.log("ERROR in getGetGrades at viewGrades.jsx: ",e);
            }
        }
    }
    useEffect(()=>{
        const controller = new AbortController();
        const signal = controller.signal;
        const getGrades = getGetGrades(signal);
        getGrades();

        return ()=>{
            controller.abort();
            const path = sessionStorage.getItem("path") || "";
            const newPath = path.substring(0,path.lastIndexOf('/'));
            sessionStorage.setItem("path",newPath);

        }
    },[]);

    
    return(
        <>
            {grades.length!==0 ?
                <>
                    <div className="bg-gray-200 text-white h-screen items-center flex-1  flex flex-col  ">
                    <h1 className="text-3xl p-5 text-black">My Grades</h1>
                    <div className="bg-white overflow-x-auto sm:rounded-3xl shadow-inner shadow-2xl overflow-hidden shadow-white border-2 border-white sm:max-w-[90%] w-[100%] w-full ">
                    <table className="w-full border-collapse ">
                        <thead>
                            <tr className="border-b-2 border-white bg-[#00778A] ">
                                <th className="border-r-2 border-white text-sm lg:text-2xl sm:text-md ">Subject</th>
                                <th className=" text-sm lg:text-2xl sm:text-md ">Grade</th>
                                
                            </tr>
                        </thead>
                        <tbody>
                            {grades.map((g,index)=>(
                                <tr key={index} className={`border-b hover:bg-gray-50 transition-colors text-black`} >
                                    <td className="border-r-2 border-white text-sm sm:text-1xl py-3">{g.sub}</td>
                                    <td className=" text-sm sm:text-1xl py-3">{g.Grade}</td>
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
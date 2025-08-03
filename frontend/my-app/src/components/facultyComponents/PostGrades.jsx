import react,{useState,useEffect,useRef} from 'react';
import {useSelector} from 'react-redux';
import {Navigate} from 'react-router-dom';
export function PostGrades(){
    // const [classes,setClasses] = useState([]);
    // const [grade,setGrade] = useState([]);
    // const [inde,setInde] = useState(-1);
    const [showGrades,setShowGrades] = useState(false);
    const [msg,setMsg] = useState("");
    const workingData= useRef([]);
    const id = useSelector(state=>state.user.id);
    // console.log(id);
    const clas = JSON.parse(sessionStorage.getItem("clas") || "{}");
    const inde = JSON.parse(sessionStorage.getItem("inde") || "-1");
    console.log("ClA: ",clas,"INd: ",inde);

    function getGetGrades(signal){
        return async(req,res)=>{
            try{
                setMsg("");
                
                const queryInp = {
                    "sub":clas.classes.sub,
                    "sec":clas.classes.sec,
                }
                const selectInp = {
                    id:1,Grade:1
                }
                const res = await fetch("http://localhost:4000/faculty/getAttendance",{
                    method:'POST',
                    headers:{
                        "Content-Type":"application/json",
                    },
                    credentials:"include",
                    body:JSON.stringify({queryInp,selectInp}),
                });
    
                let dat = await res.json();
                if(dat.message && (dat.message==="Invalid Token" || dat.message==="unauthorized")) {
                    return <Navigate to="/unauthorised" replace/>
                }
                if(dat.length!==0) {
                    dat = dat.map((key,index)=>({
                        ...key,
                        sub:queryInp.sub,
                        sec:queryInp.sec,
                        grade : 0,
                        
                }));
                    workingData.current = dat;
                    // setAttendance(dat);
                    // setGrades(dat);
                    // setInde(index);
                    // console.log("Selected Index: ",index);
                    setShowGrades(true);
                    console.log(workingData.current);
                    // setErrorMsg("");
                    
                }
                else {
                    setErrorMsg("No students belong to your class, get better");
                }
                console.log("Grade Data: ",dat);
            }catch(e) {
                console.log("Error at PostGrades.jsx: ",e);
            }

        }
    }


    useEffect(()=>{

        const controller = new AbortController();
        const signal = controller.signal;
        const getGrades = getGetGrades(signal);
        getGrades();

        return ()=>{
            const path = sessionStorage.getItem("path") || "";
            const newPath = path.substring(0,path.lastIndexOf('/'));
            sessionStorage.setItem("path",newPath);

            controller.abort();
        }
    },[]);
    
    async function submitGrades() {
        try{
            const res = await fetch("http://localhost:4000/faculty/postGrades",{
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
            setShowGrades(false);
            setTimeout(() => {
                setMsg("");
            }, 2000);
        }catch(e) {
            console.log("Error at submitAttendance in postAttendance.jsx: ",e);
            
        }
    }
    return(
        <>
            {/* <p>Classes</p> */}
            
                    
                        <div className="bg-gray-200 text-white h-screen items-center flex-1  flex flex-col"  >
                        {workingData.current?.length!==0 ? 
                        <div>
                        <h1 className="text-3xl p-5 text-[#00778A] font-bold">Mark Grades</h1>
                        <div className="flex flex-col justify-center items-center bg-white rounded-3xl max-w-xl mx-auto p-5 text-white w-[90%]">
                        {/* {inde>=0 && <><p className="text-2xl">Subject: {clas.classes.sub} Section: {clas.classes.sec}</p></> } */}
                        <table className="border-collpase table-auto">
                            <thead>
                                <tr className="border-b-2 bg-white text-[#00778A] font-semibold ">
                                    <th className="border-r-2 border-white text-sm lg:text-2xl p-3  sm:text-md ">Student_id</th>
                                    <th className="text-sm lg:text-2xl sm:text-md p-3">Grade</th>
                                </tr>
                            </thead>
                            <tbody>
                                {workingData.current.map((g,index)=>(
                                    <tr key={index} className={`border-b-2 border-white text-black p-4`}>
                                        <td className="border-r-2 border-white text-sm sm:text-1xl py-3 ">{g.id}</td>
                                        
                                        <td><input type="number" placeholder="Grade" className=" text-sm sm:text-1xl py-3 text-center rounded-3xl border-2  border-gray-300"
                                            onChange={(e)=>
                                                workingData.current[index].grade= e.target.value} /></td>
                                    </tr>
                                )) }
                            </tbody>
                            
                        </table>
                        <button className="bg-[#00778A] text-2xl px-3 mt-2 mb-5 hover:bg-green-400" onClick={submitGrades}>Submit</button>
                        </div>
                        </div>:
                        <p className="text-3xl font-bold text-black m-auto">No Students In This Class</p>
                        }
                    
                
                <p>{msg}</p>
                </div>
                
        </>
    );
}
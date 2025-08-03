import react,{useEffect,useState} from 'react';
import {Navigate} from 'react-router-dom';
import {useSelector} from 'react-redux';

export function ViewAssignments(){
    const id = useSelector(state=>state.user.id);
    const [req,setReq]= useState([]);
    const [file,setFile] = useState(null);
    const [msg,setMsg] = useState("");
    const [showSubjects,setShowSubjects] = useState(true);
    const [showDetails,setShowDetails] = useState(false);
    const [ind,setInd] = useState(-1);
    const dummy = new Array(4).fill(0);
    function getGetSubjects(signal){
        
        return async(req,res)=>{
            try{
                const queryInp = {
                    "id":id
                }
                const selectInp = {
                    id:1,
                    sub:1,
                    Assignments:1
                }
                const res = await fetch('http://localhost:4000/common/get',{
                    method:'POST',
                    headers:{
                        "Content-Type":"application/json",
                    },
                    credentials:"include",
                    body:JSON.stringify({queryInp,selectInp}),
                    signal
                });
                console.log(res.status);
                if (!res.ok) throw new Error('Network response was not ok');
                const data = await res.json();
                if(data.message && (data.message==="Invalid Token" || data.message==="unauthorized")) {
                    return <Navigate to="/unauthorised" replace/>
                }
                console.log("Recieved: ",data);
                setReq(data);
                
            }catch(e) {
                if(e.name==='AbortError') console.log("Fetch Aborted");
                else console.log("Error at getGetClasses in Classes.jsx ",e);
            }

        }
    }


    useEffect(()=>{

        const controller = new AbortController();
        const signal = controller.signal;
        const getSubjects = getGetSubjects(signal);
        getSubjects();
        const newAssignments = JSON.parse(sessionStorage.getItem("newAssignments") || "0");
        sessionStorage.setItem("newAssignments",0);
        return ()=>{
            const path = sessionStorage.getItem("path") || "";
            const newPath = path.substring(0,path.lastIndexOf('/'));
            sessionStorage.setItem("path",newPath);

            controller.abort();
        }
    },[]);
    async function handleSelect(sub) {
        for(let i=0;i<req.length;i++) {
            if(req[i].sub===sub) {
                setInd(i);
                break;
            }
        }
        setShowSubjects(false);
        setShowDetails(true);
        
    }
    async function submitAssignment(i) {
        try{
            const queryInp ={
                "id":id,
                "sec":req[ind].sub
            }
            const formData = new FormData();
            formData.append("asnm",file);
            formData.append("queryInp",JSON.stringify(queryInp));
            formData.append("no",JSON.strigify(i));

            const res = await fetch("http://localhost:4000/assignment/submitAssignment",{
                method:'POST',
                credentials:"include",
                body:formData
            });
            const data = await res.json();
            setMsg(data.message);
            setTimeout(()=>{
                setMsg("");
            },3000)
        }catch(e) {
            console.log("Error at submitAssignment in ViewAssignments.jsx: ",e);
            
        }
    }
    async function showAssignment(index) {
        try{
            const res = await fetch(`http://localhost:4000/common/getFile/${req[ind].id}/${req[ind].sub}/${index}`,
            {credentials:"include"});
            const blob = await res.blob();
            if(blob.message && (blob.message==="Invalid Token" || data.message==="unauthorized")) {
                return <Navigate to="/unauthorised" replace/>
            }
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href=url;
            link.download= `Assignment${index}.txt`;
            link.click();
            URL.revokeObjectURL(url);
        }catch(e){
            console.log(`Error at showAssignment in ViewAssignment.jsx ${e}`);
        }
    }
    return(
        <>
            {showSubjects && 
                <>
                    <div className="bg-gray-200 h-screen max-w-screen">
                    <h1 className="text-3xl p-5 text-black">Subjects</h1>
                    {/* grid-cols-[repeat(auto-fit,minmax(150px,1fr))]  */}
                    <div className=" rounded-3xl grid gap-4 p-4 grid grid-cols-[repeat(auto-fit,minmax(360px,_1fr))] 
                        gap-4 text-white justify-items-center place-items-center mx-auto">
                    {req.map((r,index)=>(
                        <div key={index} className="p-3 my-3 mx-3 border-b-4  bg-[#00778A] h-48 w-80
                        border-white hover:border-gray-600 hover:border-8 focus:border-blue-400 focus:border-b-8 rounded-3xl
                            flex flex-row justify-center items-center"
                         onClick={()=>handleSelect(r.sub)}>{r.sub}
                        <br/>
                        </div>
                    ))}
                    {/* {dummy.map((r,index)=>(
                        <div key={index} className="p-3 my-3 mx-3 border-b-4  bg-[#00778A] h-48 w-80
                        border-white hover:border-gray-600 hover:border-8 focus:border-blue-400 focus:border-b-8 rounded-3xl
                            flex flex-row justify-center items-center"
                         >{index}
                        <br/>
                        </div>
                    ))} */}
                    </div>
                    </div>
                </>

            }
            {showDetails &&
                <>
                <div className="bg-gray-200 text-white h-screen items-center flex-1  flex flex-col  ">
                    <h1 className="text-3xl p-5 text-black">Assignments</h1>
                    <div className="bg-white overflow-x-auto sm:rounded-3xl shadow-inner shadow-2xl overflow-hidden shadow-white border-2 border-white sm:max-w-[90%] w-[100%] w-full ">
                    {req[ind]?.length!==0 && <table className="w-full border-collapse ">
                        <thead>
                            <tr className="border-b-2 border-white bg-[#00778A] ">
                                <th className="border-r-2 border-white text-sm lg:text-2xl sm:text-md ">Assignment No</th>
                                <th className="border-r-2 border-white text-sm lg:text-2xl sm:text-md ">Assignment</th>
                                <th className="text-sm lg:text-2xl sm:text-md ">Submission</th>
                            </tr>
                        </thead>
                        <tbody>
                            {req[ind].Assignments.map((r,i)=>(
                                <tr key={i} className={`border-b hover:bg-gray-50 transition-colors text-black`}>
                                    <td className="border-r-2 border-white text-sm sm:text-1xl py-3">{r.no}</td>
                                    <td className="border-r-2 border-white text-sm sm:text-1xl py-3"><button onClick={()=>showAssignment(r.no)}>Download Assignment</button></td>
                                    <td className="text-sm sm:text-1xl py-3 ">{r.subm?'Submitted':
                                        <>
                                            <input type="file"onChange={e => setFile(e.target.files[0])} /> 
                                            <button onClick={()=>submitAssignment(r.no)}><span className="text-green-600">Submit</span></button>
                                        </>}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>}
                    </div>
                <button className="bg-gray-500 text-white mt-8 rounded-3xl p-3 hover:p-4" onClick={()=>{setShowDetails(false);setShowSubjects(true);}}>Go Back</button>
                </div>
                </>
            }
        </>
    );
}
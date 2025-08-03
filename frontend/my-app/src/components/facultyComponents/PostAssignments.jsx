import react,{useState,useEffect,useRef} from 'react';
import {useSelector} from 'react-redux';
import {useLocation} from 'react-router-dom';
import {Navigate,useNavigate} from 'react-router-dom';
export function PostAssignments(){
    // const [classes,setClasses] = useState([]);
    const id = useSelector(state=>state.user.id);
    const [prev,setPrev]=useState();
    // const [inde,setInde] = useState();
    const [file,setFile] = useState(null);
    const [showDet,setShowDet] = useState(false);
    const [showAssignments,setShowAssignments] = useState(true);
    const [msg,setMsg] =useState("");
    const [removeMsg,setRemoveMsg] =useState([]);
    const [da,setDa]= useState([]);
    const [total,setTotal] = useState(0);
    const [det,setDet]=useState();
    const [i,setI] = useState(null);
    // const [a,setA]=useState([]);
    const [c,setC] = useState(null);
    const [showMsg,setShowMsg] = useState(false);
    const [disable,setDisable] = useState(false);
    const [removeIndex,setRemoveIndex] = useState(-1);
    const [showRemoveMsg,setShowRemoveMsg] = useState(false);
    const [dummy,setDummy] = useState(true);

    const location = useLocation();
    const navigate = useNavigate();
    const clas = JSON.parse(sessionStorage.getItem("clas") || "{}");
    const inde = JSON.parse(sessionStorage.getItem("inde") || "-1");
    console.log(id);
    // function getGetClasses(signal){
    //     return async(req,res)=>{
    //         try{
    //             const res = await fetch('http://localhost:4000/classes/prev',{
    //                 method:'POST',
    //                 headers:{
    //                     "Content-Type":"application/json",
    //                 },
    //                 credentials:"include",
    //                 body:JSON.stringify({id:id}),
    //                 signal
    //             });
    //             console.log(res.status);
    //             if (!res.ok) throw new Error('Network response was not ok');
    //             const data = await res.json();
    //             console.log("Recieved: ",data);
    //             setClasses(data);
    //         }catch(e) {
    //             if(e.name==='AbortError') console.log("Fetch Aborted");
    //             else console.log("Error at getGetClasses in Classes.jsx ",e);
    //         }

    //     }
    // }
    function getGetAssignments(signal) {
        return async(req,res)=>{
            try{
                const queryInp = {
                    "sub":clas.classes.sub,
                    "sec":clas.classes.sec,
                    "Assignments.asnm":{$ne : null}
                }
                
                const selectInp = {
                    id:1,Assignments:1
                }
                console.log(1);
                const res = await fetch("http://localhost:4000/assignment/prevAssignments",{
                    method:'POST',
                    headers:{
                        "Content-Type":"application/json",
                    },
                    credentials:"include",
                    body:JSON.stringify({queryInp,selectInp}),
                });
                
                let data = await res.json();
                if(data.message && (data.message==="Invalid Token" || data.message==="unauthorized")) {
                    return <Navigate to="/unauthorised" replace/>
                }
                console.log("DAta: ",data);
                setDa(data);
                setTotal(data.length);
                 
                 let temp = new Array(data[0].Assignments.length).fill(null).map(()=>({no:-1,submitted:0}));
    
                console.log("d: ",data.length);
                console.log("t: ",temp.length);
                 data.forEach(d => {
                    d.Assignments.forEach((da,indd)=>{
                       if(da.subm) temp[indd].submitted++;
                       temp[indd].no = da.no;
                       removeMsg.push("Remove");
                    });
                 });
                console.log("t: ",temp.length);
                setPrev(temp);
                
                setShowAssignments(true);
            
                
            }catch(e) {
                console.log("Error at PostAttendance.jsx: ",e);
            }
        }
    }


    useEffect(()=>{

        const controller = new AbortController();
        const signal = controller.signal;
        const getAssignments = getGetAssignments(signal);
        getAssignments();

        return ()=>{
            const path = sessionStorage.getItem("path") || "";;
            const newPath = path.substring(0,path.lastIndexOf('/'));
            sessionStorage.setItem("path",newPath);

            controller.abort();
        }
    },[dummy]);
    // async function handleSelect(clas,ind) {
    //     try{
    //         if(clas==undefined) clas = c;
    //         if(ind===undefined) ind=i;
    //         setC(clas);
    //         setI(ind);
    //         console.log("CLAS: ",clas);
    //         console.log("IND: ",ind)
    //         const queryInp = {
    //             "sub":clas.classes.sub,
    //             "sec":clas.classes.sec,
    //             "Assignments.asnm":{$ne : null}
    //         }
            
    //         const selectInp = {
    //             Student_id:1,Assignments:1
    //         }
    //         console.log(1);
    //         const res = await fetch("http://localhost:4000/assignment/prevAssignments",{
    //             method:'POST',
    //             headers:{
    //                 "Content-Type":"application/json",
    //             },
    //             credentials:"include",
    //             body:JSON.stringify({queryInp,selectInp}),
    //         });
            
    //         let data = await res.json();
    //         console.log("DAta: ",data);
    //         setDa(data);
    //         setTotal(data.length);
    //         //  let temp = new Array(data[0].Assignments.length).fill(0);
             
    //          let temp = new Array(data[0].Assignments.length).fill(null).map(()=>({no:-1,submitted:0}));

    //         console.log("d: ",data.length);
    //         console.log("t: ",temp.length);
    //          data.forEach(d => {
    //             d.Assignments.forEach((da,indd)=>{
    //             //    if(d.subm) temp[Number(da.no)-1]++;
    //                if(da.subm) temp[indd].submitted++;
    //                temp[indd].no = da.no;
    //                removeMsg.push("Remove");
    //             });
    //          });
    //         console.log("t: ",temp.length);
    //         setPrev(temp);
    //         setInde(ind);
    //         setShowAssignments(true);
    //         console.log("P: ",prev);
        
            
    //     }catch(e) {
    //         console.log("Error at PostAttendance.jsx: ",e);
    //     }
    // }
    async function uploadAssignment() {
        try{
            console.log("Classes: ",clas.classes    );
            console.log("Index: ",inde);
            const queryInp ={
                "sub":clas.classes.sub,
                "sec":clas.classes.sec
            }
            const formData = new FormData();
            formData.append("asnm",file);
            formData.append("queryInp",JSON.stringify(queryInp));
            

            const res = await fetch("http://localhost:4000/assignment/uploadAssignment",{
                method:'POST',
                credentials:"include",
                body:formData
            });
            const data = await res.json();
            if(data.message && (data.message==="Invalid Token" || data.message==="unauthorized")) {
                return <Navigate to="/unauthorised" replace/>
            }
            setShowMsg(true);
            setTimeout(() => {
                setShowMsg(false);
            }, 2000);
            setMsg(data.message);
            setDummy(prev=>!prev);
            
            const newAssignments = JSON.parse(sessionStorage.getItem("newAssignments") || "0");
            sessionStorage.setItem("newAssignments",newAssignments+1);
            console.log("nA: ",newAssignments);
            // setShowAss(false);
        }catch(e) {
            console.log("Error at uploadAssignment in postAssignment.jsx: ",e);
            
        }
    }
    function showDetails(att,index) {
        try{
            const tempDet = da.map((d)=>({
                id:d.id,
                submitted:d.Assignments[index].subm!==null
            }));
            console.log("TEMP: ",tempDet);
            setDet(tempDet);
            setShowDet(true);
            setShowAssignments(false);
            
        }catch(e){
            console.log("Error in showDetails in postAssignments.jsx ",e);
        }
    }
    async function removeAssignment(){
        
        try{
            console.log(2);
            const queryInp = {
                sub : clas.classes.sub,
                sec: clas.classes.sec,
                
            }
            console.log(3);
            console.log("Prev: ",prev);
            console.log("RI: ",removeIndex);
            const res = await fetch("http://localhost:4000/assignment/removeAssignment",{
                method:'POST',
                headers:{
                    "Content-Type":"application/json",
                },
                credentials:"include",
                body:JSON.stringify({queryInp,no:prev[removeIndex-1].no}),
            });
            console.log(4);
            const data = await res.json();
            if(data.message && (data.message==="Invalid Token" || data.message==="unauthorized")) {
                return <Navigate to="/unauthorised" replace/>
            }
            setMsg("Assignment Removed Successfully");
             
            setDummy(prev=>!prev);
            setShowRemoveMsg(false)
        }catch(e){
            console.log("Error at removeAssignment in PostAssignments.jsx: ",e);
        }
        
        
    }
    function initiateRemove(index){
        
        setShowDet(false);
        setShowAssignments(true);
        setShowRemoveMsg(true);
        setRemoveIndex(index+1);
    }
    function handleBack1(){
        setShowAssignments(false);
        navigate('/post');
    }
    function handleBack2(){
        setShowAssignments(true);
        setShowDet(false);
    }
    return(
        <>
            <div className="bg-gray-200 text-white w-full items-center flex-1 h-screen overflow-hidden flex flex-col "> 
            {/* <p>Classes</p> */}
            {!showAssignments ? (showDet && (
                    <>
                    <h1 className="text-3xl my-4 pb-3 text-[#00778A] font-bold">Submissions</h1>
                    <div className="bg-white rounded-3xl shadow-inner shadow-2xl  shadow-white border-2 
                        border-white max-w-[40%] w-full overflow-x-auto w-full text-[#00778A]">
                        
                        <table className="w-full table-auto border-collapse">
                            <thead>
                            <tr className="text-[#00778A] border-b-2 border-gray-300 text-lg">
                                <th className="p-3">Student ID</th>
                                <th className="p-3 text-center">Status</th>
                            </tr>
                            </thead>
                            <tbody>
                                {det.map((d,index)=>(
                                    <tr key={index} className="hover:bg-gray-100 border-b border-gray-200">
                                    <td className="p-3">{d.id}</td>
                                    <td className="p-3 text-center">
                                    <span
                                        className={`px-4 py-1 rounded-full text-sm font-semibold ${
                                        d.submitted
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-red-100 text-red-700'
                                        }`}
                                    >
                                        {d.submitted ? 'Submitted' : 'Not Submitted'}
                                    </span>

                                    </td> 
                                    </tr>
                                )) }
                            </tbody>
                        </table>
                    </div>
                    <button className="border-2 border-white rounded-3xl px-3 py-2 bg-gray-500 
                            hover:p-4 hover:text-2xl mt-5" onClick={handleBack2}>Go Back</button>
                </>
                )
                )
             :
                    <>
                        <h1 className="text-3xl my-6 text-[#00778A] font-bold">Assignments</h1>
                        {(prev && prev.length!==0) &&
                        <div className="grid gap-6 mb-12 md:grid-cols-2 w-[90%] gap-4 overflow-y-auto overflow-x-hidden"> 
                        
                        
                            {prev.map((p,index)=>(
                                
                                <div key={index} onClick={()=>showDetails(p,index)} 
                                    className="relative rounded-2xl bg-[#00778A] shadow-lg m-2 text-white p-6 hover:scale-[1.02] transition cursor-pointer">
                                    <h2 className="text-xl font-semibold mb-2 ml-auto">Assignment {index+1}</h2>
                                    
                                    <div className="flex justify-between text-sm">
                                        <p>Assigned: {total}</p>
                                        <p>Submitted: {p.submitted}</p>
                                        <button className="absolute top-3 right-3 bg-white text-[#00778A] hover:bg-red-500 hover:text-white text-xs px-3 py-1 rounded-full transition"
                                        onClick={(e)=>{e.stopPropagation();initiateRemove(index)}}>Remove</button>
                                    </div>
                                    
                                    
                                    
                                </div>
                            )) }
                        
                    {showRemoveMsg &&  <>
                            <div className="text-2xl p-2 text-[#00778A]">
                                <p >Do You Want To Remove Assignment {removeIndex}? </p>
                                <button onClick={removeAssignment} className=" hover:text-3xl hover:text-green-400 mx-3">YES</button>
                                <button onClick={()=>setShowRemoveMsg(false)} className=" hover:text-3xl hover:text-red-400 mx-3">NO</button>
                            </div>
                        </>}
                    </div>
                        }
                        
                        <div className="bg-white my-6 flex flex-col rounded-3xl p-3 items-center shadow-md justify-center">
                        <h1 className="text-3xl mt-11 mb-6 text-[#00778A] font-bold">Add Assignment</h1>
                        <div className="mx-auto border-2 border-gray-200 rounded-3xl text-white p-3 bg-[#00778A]">
                            <input type="file" onChange={e => setFile(e.target.files[0])}  className="w-full "/> 
                        </div>
                        <button className="border-2 bg-[#00778A] px-3 mt-5 rounded-3xl text-2xl 
                            " 
                            onClick={uploadAssignment}>Add</button>

                        <br/>
                        </div>
                        {showMsg && <><p className="text-green-500">{msg}</p> <br/></>}
                        <button className="border-2 border-white rounded-3xl px-3 py-2 bg-gray-500 
                            hover:p-4 hover:text-2xl" onClick={handleBack1}>Go Back</button>
                    </>
                    
                }

                {/* <p>{msg}</p> */}
                </div>

        </>
    );
}
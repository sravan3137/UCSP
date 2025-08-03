import react,{useState,useEffect} from 'react';
import {useForm} from 'react-hook-form';
import {useSelector} from 'react-redux';
import {Navigate} from 'react-router-dom';
import {ArrowRight} from "lucide-react";



export function Classes() {
    const {
        register,
        handleSubmit,
        setValue,
        formState:{errors,touchedFields},
    } = useForm();
    const [updateMsg,setUpdateMsg] = useState('');
    const [classes,setClasses] =  useState([]);
    const [isAdd,setIsAdd] = useState(false);
    const id =useSelector(state=>state.user.id);
    const [fetched,setFetched]=useState(false);
    

    useEffect(()=>{
        return ()=>{

            const path = sessionStorage.getItem("path") || "";
            const newPath = path.substring(0,path.lastIndexOf('/'));
            sessionStorage.setItem("path",newPath);     

        }
    },[]);
    function getGetClasses(signal){
        return async(req,res)=>{
            console.log("ID: ",id);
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
                setFetched(true);
            }catch(e) {
                if(e.name==='AbortError') console.log("Fetch Aborted");
                else console.log("Error at getGetClasses in Classes.jsx ",e);
            }

        }
    }
    const [classChange,setClassChange] = useState(false);
    useEffect(()=>{
        const controller = new AbortController();
        const signal = controller.signal;
        const getClasses = getGetClasses(signal);
        getClasses();
        console.log("Fetching");
        return ()=>{
            controller.abort();
        };
    },[classChange]);
    async function handleRemove(clas) {
        try{
            const removeClass = {
                "id":id,
                "classes":{
                    "sub":clas.classes.sub,
                    "sec":clas.classes.sec
                }
            } 
            const res = fetch('http://localhost:4000/classes/removeClass',{
                method:'POST',
                headers:{
                    "Content-Type":"application/json",
                },
                credentials:"include",
                body:JSON.stringify(removeClass),
            });
        
            if(res.ok) setUpdateMsg('Class Removed Successfully');
            const data = res.json();
            if(data.message && (data.message==="Invalid Token" || data.message==="unauthorized")) {
                return <Navigate to="/unauthorised" replace/>
            }
            setClassChange(!classChange);
        }catch(e) {
            console.log("Error at handleRemove in Classes.jsx");
        }
    }
    async function addClass(data) {
        try{
            const fullData = {...data,id:id};
            const res = await fetch('http://localhost:4000/classes/addClass',{
                method:'POST',
                headers:{
                    "Content-Type":"application/json",
                },
                credentials:"include",
                 
                body:JSON.stringify(fullData),
            });
            console.log(res.status);

            const d = await res.json();
            if(d.message && (d.message==="Invalid Token" || d.message==="unauthorized")) {
                return <Navigate to="/unauthorised" replace/>
            }
            console.log("D: ",d.message);
            if(d.message==="Class Added Successfully"){
                // console.log(true);
                setIsAdd(false);
            }setClassChange(!classChange);
            setUpdateMsg(d.message);
        }
        catch(e){
            setUpdateMsg("Check logs");
            console.log("Error occurred at Classes.jsx ",e);
            
        }
    }
    return (
        <>
            <div className="relative bg-gray-200 flex h-screen w-full transition-all ease-in-out">
               {!isAdd && <button onClick={()=>setIsAdd(prev=>!prev)}className="w-[15%] bg-[#00778A] absolute right-3 top-1 mx-auto m-2 rounded p-3 text-2xl text-white">Add Class</button>}
            <div className="flex  flex-row items-start h-full w-full gap-4 ">
                
                {classes.length!==0 ? (

                    <div className={`${isAdd?'w-[75%]':'w-[100%]'} 
                        rounded-3xl  text-white  p-5 flex flex-col items-start`}>
                        <h1 className="text-4xl text-black mb-3">Classes</h1>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4 w-full ">
                       
                        {classes.map((clas,index)=>(
                                <div key={index} className="text-black bg-white rounded-xl shadow p-4 text-center w-full"  >
                                    <h2 className="text-lg font-semibold text-gray-800">Subject:{clas.classes.sub}</h2>
                                    <p className="text-sm text-gray-500 ">Section:{clas.classes.sec}</p>
                                    <button className=" text-1xl p-1 text-white bg-red-400 w-[50%] mx-auto 
                                        " onClick={()=>handleRemove(clas)}>Remove</button>
                                </div>
                                
                            ))}
                        </div>
                        
                    </div>
                     ):(  <p className="w-[75%]">{fetched?'You Have No Classes Yet':'Loading...'}</p> )
                }      
                
                {isAdd && 
                    <div className={`w-[25%] h-full transform transition-transform duration-500 overflow-hidden ${
                        isAdd ? "translate-x-0" : "translate-x-full"
                      }`}>
                    <div className="relative bg-[#00778A]  shadow-md h-full">
                    <h1 className="text-4xl text-white ">Add Class</h1>
                    <button className="absolute right-1 top-1" onClick={()=>setIsAdd(prev=>!prev)}><ArrowRight className="text-white mt-2 mr-1"/></button>
                        <form onSubmit={handleSubmit(addClass)} className=" text-white flex flex-col items-start mx-2 my-3 ">
                            
                            <label>Subject</label>
                            <input type="text" className="p-1 text-black w-full" {...register('classes.sub',{
                                required:true,
                            })} /><br/>
                            <label>Section</label>
                            <input type="text" className="p-1 text-black w-full " {...register('classes.sec',{
                                required:true,
                            })} /><br/>
                            <button type="submit" className="mx-auto rounded p-2 bg-white text-1xl text-[#00778A] ">Add</button>
                        </form><br/>
                        <p className="my-3 p-3 text-white">{updateMsg}</p>
                    </div>
                    
                    </div>
                }
                
            </div>
            </div>
        </>
    );
}
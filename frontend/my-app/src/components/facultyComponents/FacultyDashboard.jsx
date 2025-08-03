import react,{useState,useEffect} from 'react';
import {useNavigate} from 'react-router-dom';
import {changeRole,changeId} from '../../slices/userSlice.js';
import {useSelector,useDispatch} from 'react-redux';
import {Navigate} from 'react-router-dom';

export function FacultyDashboard() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const role = useSelector(state=>state.user).role;
    const [announcements,setAnnouncements] = useState([]);
    const [announcement,setAnnouncement] = useState("");
    const [durationInMins,setDurationInMins] = useState();
    const [msg,setMsg] = useState("");
    const [currIndex,setCurrIndex]=useState(1);
    const [nextFetch,setNextFetch]= useState(false);
    function getGetAnnouncements(signal) {
        return async(req,res)=>{
            try{
                console.log(1);
                if(announcements.length<currIndex*4) {
                    const queryInput = announcements.length===0?{lim:4}:{prevExp:announcements[announcements.length-1].expiresAt,lim:4};
                    const res = await fetch('http://localhost:4000/announcements/getAnnouncements',{
                        method:'POST',
                        headers:{
                            "Content-Type":"application/json",
                        },
                        credentials:"include",
                        body:JSON.stringify(queryInput),
                    });
                    const ann = await res.json();
                    console.log("ANN: ",ann);
                    const temp = [...announcements];
                    ann.map((a,index)=>{
                        temp.push(a);
                        // currMax=Math.max(currMax,a._id);
                    });
                    // if(currMax>max) setMax(currMax); 
                    setAnnouncements(temp);
                    console.log(temp.length," ",currIndex);
                }
            }catch(e){
                console.log("Error at getAnnouncements ",e);
            }
        }
    }
    useEffect(()=>{
        const controller = new AbortController();
        const signal = controller.signal;
        const getAnnouncements = getGetAnnouncements(signal);
        getAnnouncements();
        return ()=>{

            const path = sessionStorage.getItem("path") || "";
            const newPath = path.substring(0,path.lastIndexOf('/'));
            sessionStorage.setItem("path",newPath);
            controller.abort();
        }
    },[nextFetch]);
    useEffect(()=>{
        const interval = setInterval(() => {
            setAnnouncements((prev)=>
                prev.filter((a)=> new Date(a.expiresAt)>new Date())
            );
        }, 1000);
        return ()=>clearInterval(interval);
    },[]);
    useEffect(()=>{
        const path = sessionStorage.getItem("path") || "";
        console.log("path: ",path);
        if(path!=='') navigate(path);
    },[]);
    function showAnnouncements() {
        const res=[];
        
        for(let i=(currIndex-1)*4;i<currIndex*4 && i<announcements.length;i++) {
            
            res.push(<div key={i} className="rounded-2xl bg-[#00778A] text-white p-6 shadow-lg hover:scale-[1.02] transition">{announcements[i].announcement}</div>);
        }
        return res;
    }
    
    return (
        <>
            
            <div className="min-h-screen bg-gray-200 p-8">
                <h1 className="text-[#00778A] text-4xl font-bold mb-12">Announcements</h1>
            {announcements.length>(currIndex-1)*4 ? 
                        <div className="flex-1">
                            <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
                                {/* <h1 className="text-black text-3xl mb-5">Announcements</h1> */}
                                {/* {announcements.map((a,index)=>(
                                    <div key={index} className="border-gray-500 border-2  bg-white  ">{a.announcement}</div>
                                ))} */}
                                {showAnnouncements()}
    
                                
                            </div>
                            <div className="flex flex-row justify-evenly">
                                {currIndex!==1 && <button className="bg-gray-400 text-white rounded-2xl mt-6 text-lg p-3" onClick={()=>setCurrIndex(currIndex-1)}>prev</button>}
                                    {announcements.length>3  && <button className="bg-gray-400 text-white rounded-2xl mt-6 text-lg p-3 " 
                                    onClick={()=>{setCurrIndex(currIndex+1);setNextFetch(!nextFetch)}}>Next</button>}
                            </div>
                        </div>:
                        <div>
                            <p>No More Announcements</p>
                           {currIndex!=1 && <button className="bg-gray-400 text-white rounded-2xl mt-6 text-lg p-3 " onClick={()=>setCurrIndex(currIndex-1)}>prev</button>}
                        </div>
                    }
            </div>
            
        </>);
}


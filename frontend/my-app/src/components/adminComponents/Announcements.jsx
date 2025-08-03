import react,{useState,useEffect} from 'react';
export function Announcements(){
    const [announcements,setAnnouncements] = useState([]);
    const [announcement,setAnnouncement] = useState("");
    const [durationInMins,setDurationInMins] = useState();
    const [msg,setMsg] = useState("");
    // const [max,setMax]= useState(0);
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
        console.log("now");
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
    },[nextFetch]); //announcement in dependency array
    useEffect(()=>{
        const interval = setInterval(() => {
            setAnnouncements((prev)=> {
               const updated =  prev.filter((a)=> new Date(a.expiresAt)>new Date());
               if(updated.length!==prev.length) {
                setNextFetch(!nextFetch);
                return updated;
               }
               return prev;
            });
        }, 1000);
        return ()=>clearInterval(interval);
    },[]);
    async function makeAnnouncement(){
        try{
            if(!announcement || announcement.trim()==="") {
                setMsg("Announcement cannot be null");
                return;
            }
            if(durationInMins<=0) {
                setMsg("Set Valid Expiry time");
            }
            const res = await fetch('http://localhost:4000/announcements/makeAnnouncement',{
                    method:'POST',
                    headers:{
                        "Content-Type":"application/json",
                    },
                    credentials:"include",
                    body:JSON.stringify({announcement,durationInMins}),
                });
                setAnnouncement("");
                setNextFetch(!nextFetch);
                
                // console.log("CI: ",currIndex);

                setDurationInMins(0);
                setMsg("");
        }catch(e){
            console.log("Error at makeAnnnouncement ",e);
        }
    }
    function showAnnouncements() {
        const res=[];
        
        for(let i=(currIndex-1)*4;i<currIndex*4 && i<announcements.length;i++) {
            
            res.push(<div key={i} className="rounded-2xl bg-[#00778A] text-white p-6 shadow-lg hover:scale-[1.02] transition">{announcements[i].announcement}</div>);
        }
        return res;
    }
    return(
        <>
            <div className="min-h-screen bg-gray-200 p-8">
                <h1 className="text-4xl font-bold text-center text-[#00778A] mb-10">Announcements</h1>
                <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow-xl mb-12">
                    <h1 className="text-[#00778A] font-semibold text-2xl mb-5">Post New Announcement</h1>
                    <div className="flex flex-col gap-4">
                        <textarea value={announcement} onChange={(e)=>setAnnouncement(e.target.value)} rows={4} 
                            placeholder="Write your announcement here..." className="border border-gray-300 rounded-xl p-4 resize-none text-gray-800 focus:outline-[#00778A]" />
                        
                        <input type="number" value={durationInMins} className="border border-gray-300 rounded-xl p-4 text-gray-800 focus:outline-[#00778A]" onChange={(e)=>setDurationInMins(e.target.value)} 
                            placeholder="Expiry (in minutes)"  min="1"  />
                        <button onClick={()=>makeAnnouncement()} className="bg-[#00778A] hover:bg-[#005c6a] text-white font-semibold px-6 py-2 rounded-full transition">Announce</button>
                    </div>
                    <p className="text-red-300">{msg}</p>
                </div>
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
            
        </>
    );
}
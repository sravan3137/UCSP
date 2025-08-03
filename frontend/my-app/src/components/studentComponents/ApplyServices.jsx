import react,{useState,useEffect} from 'react';
import {useForm,useWatch} from 'react-hook-form';
export function ApplyServices(){
    const services = ['BussPass','Hostel'];
    // const [showBP,setShowBP] = useState(false || sessionStorage.getItem("serv")==="l");
    // const [showL,setShowL] = useState(false || sessionStorage.getItem("serv")==="bp");
    const [showBP,setShowBP] = useState(false);
    const [showL,setShowL] = useState(false);
    const [showMsg,setShowMsg] = useState(false);
    
    const [bps,setBps] = useState([]);
    const [ls,setLs] = useState([]);
    const [msg,setMsg] = useState("");
    const {
        register:registerBP,
        handleSubmit:handleSubmitBP,
        formState:{errors:errorsBP,touchedFields:touchedFieldsBP},
        reset:resetBP,
    } = useForm({mode:"onTouched"});
    const {
        register:registerL,
        handleSubmit:handleSubmitL,
        formState:{errors:errorsL,touchedFields:touchedFieldsL},
        reset:restL,
    } = useForm({mode:"onTouched"});
    useEffect(()=>{
        return ()=>{
            const path = sessionStorage.getItem("path") || "";
            const newPath = path.substring(0,path.lastIndexOf('/'));
            sessionStorage.setItem("path",newPath);

        }
    },[]);
    async function getBP() {
        try{
            const res = await fetch("http://localhost:4000/service/getBP",{
                method:'GET',
                headers:{
                    "Content-Type":"application/json",
                },
                credentials:"include",
            });
            const data = await res.json();
            
            setBps(data);
            console.log("T: ",typeof bps);

        }catch(e){
            console.log("Error At getBP,ApplyServices.jsx: ",e);
        }
    }
    async function reqBP(fdata) {
        try{
            const inp = {
                "address":fdata.address,
                "nod":fdata.nod,
            }
            const res = await fetch("http://localhost:4000/service/reqBP",{
                method:'POST',
                headers:{
                    "Content-Type":"application/json",
                },
                credentials:"include",
                body:JSON.stringify(inp)
            });
            const data =  res.json();
            console.log(data.message);
            // const temp = [...bps];
            // temp.push(data);
            // setBps(temp);
            // console.log()
            if(res.status!==400) {
                getBP();
                setShowMsg(true);
                setMsg("Request has been sent, Waiting for the approval");
                setTimeout(() => {
                    setShowMsg(false);
                  }, 2000);
            }
            else setMsg("Loading..");
        }catch(e) {
            console.log("Error at reqBP, ApplyServices.jsx: ",e);
        }
    }
    function handleBP() {
        sessionStorage.setItem("serv","bp");
        getBP();
        setShowBP(true);
        setShowL(false);
    }
    async function getL() {
        try{
            const res = await fetch("http://localhost:4000/service/getL",{
                method:'GET',
                headers:{
                    "Content-Type":"application/json",
                },
                credentials:"include",
            });
            const data = await res.json();
            setLs(data);

        }catch(e){
            console.log("Error At getL,ApplyServices.jsx: ",e);
        }
    }
    async function reqL(fdata) {
        try{
            const inp = {
                "from":fdata.from,
                "to":fdata.to,
                "reason":fdata.reason,
            };
            const res = await fetch("http://localhost:4000/service/reqL",{
                method:'POST',
                headers:{
                    "Content-Type":"application/json",
                },
                credentials:"include",
                body:JSON.stringify(inp)
            });
            const data =  res.json();
            if(res.status!==400) {
                getL();
                setShowMsg(true);
                setMsg("Request has been sent, Waiting for the approval");
                setTimeout(() => {
                    setShowMsg(false);
                  }, 2000);
            }
            else setMsg("Loading..");
        }catch(e) {
            console.log("Error at reqL, ApplyServices.jsx: ",e);
        }
    }
    function handleL() {
        sessionStorage.setItem("serv","l");
        getL();
        setShowL(true);
        setShowBP(false);
    }
    function handleBack() {
        setShowBP(false);
        setShowL(false);
    }
    return(
        <>
            <div className="bg-gray-200 h-screen max-w-screen overflow-hidden flex flex-col justify-center items-center flex-wrap ">

                {!showBP && !showL && <div className=" rounded-3xl flex flex-row 
                         text-white justify-center items-center w-full max-w-full gap-[10%] h-screen">
                    <div className=" p-3 my-3 mx-3  bg-[#00778A] h-[30%] w-[30%]
                         hover:border-gray-600 hover:border-8   rounded-3xl
                            flex flex-row justify-center items-center text-2xl" onClick={handleBP}>BussPass</div>
                    <div className=" p-3 my-3 mx-3   bg-[#00778A] h-[30%] w-[30%]
                         hover:border-gray-600 hover:border-8   rounded-3xl
                            flex flex-row justify-center items-center text-2xl" onClick={handleL}>Leave</div>
                </div>}

                {showBP && <div className="flex flex-row w-full h-full">
                    <div className="flex flex-col  w-[50%] h-full items-center justify-center">
                        <div className=" w-[60%] ">
                            <h1 className="text-2xl mb-3">Busspass Application</h1>
                            <form onSubmit={handleSubmitBP(reqBP)} className="flex flex-col border-8 rounded-3xl  border-[#00778A] w-full p-4  items-start">
                            
                                <label>Address:</label>
                                <textarea className="border-2 rounded border-[#00778A] w-full p-1" {...registerBP("address",{required:"Address Required"})}/><br/>
                                {touchedFieldsBP.address && errorsBP.address && <p className="text-red-400 mx-auto mb-2">{errorsBP.address.message}</p>}
                                <label>No. Of Days:</label>
                                <input type="number" {...registerBP("nod",{required:"Enter No, Of Days"})}className="border-2 rounded border-[#00778A] w-full p-1" /><br/>
                                {touchedFieldsBP.nod && errorsBP.nod && <p className="text-red-400 mx-auto mb-2">{errorsBP.nod.message}</p>}
                                <button type="submit" className="mx-auto bg-[#00778A] rounded p-2 text-white" >Apply</button>
                            </form>
                        </div>
                        {showMsg && <h2 className="mt-3 text-black">{msg}</h2>}
                        <button className="border-2 border-black mx-auto mt-[10%]" onClick={handleBack}>Go Back</button>

                    </div>
                    
                    <div className="w-[60%]">
                        {bps.length!==0 && 
                        <div className=" h-full">
                            <h1 className="text-2xl p-2">Your Applications</h1>
                        <div className="flex flex-col h-full w-full overflow-y-auto  shadow-inner shadow-2xl  shadow-white ">
                            
                            
                        {bps.map((b,index)=>(
                                <div key={index} className="bg-[#00778A] text-white m-2 flex flex-col items-start pb-12 rounded-3xl p-3 w-[90%">
                                    <div><label>AppliedOn:</label><span> {b.appliedOn.split("T")[0]}</span></div>
                                    <div><label>Address:</label><span> {b.address}</span><br/></div>
                                    <div><label>Duration:</label><span> {b.nod}</span><br/></div>
                                    <div><label>Status:</label><span> {b.status}</span><br/></div>
                                </div>
                                   
                                ))}
                        </div>
                        </div>}
                    </div>
                </div>}



                {showL && <div className="flex flex-row w-full h-full">
                    <div className="flex flex-col  w-[50%] h-full items-center justify-center">
                    <div className=" w-[60%] ">
                            <h1 className="text-2xl mb-3">Apply Leave</h1>
                            <form onSubmit={handleSubmitL(reqL)} className="flex flex-col border-8 rounded-3xl  border-[#00778A] w-full p-4  items-start">
                                <label>From:</label>
                                <input type="date" {...registerL("from",{required:"Please Enter From date"})} className="border-2 rounded border-[#00778A] w-full p-1"/><br/>
                                {touchedFieldsL.from && errorsL.from && <><br/><p>{errorsL.from.message}</p></>}
                                <label>To:</label>
                                <input type="date" {...registerL("to",{required:"Please Enter To date"})} className="border-2 rounded border-[#00778A] w-full p-1"/><br/>
                                {touchedFieldsL.to && errorsL.to && <><p>{errorsL.to.message}</p><br/></>}
                                <label>Reason:</label><br/>
                                <textarea  {...registerL("reason",{required:"Reason for leave?"})} className="border-2 rounded border-[#00778A] w-full p-1"/><br/>
                                <button type="submit" className="mx-auto bg-[#00778A] rounded p-2 text-white" >Apply</button>
                            </form>
                        </div>
                        {showMsg && <h2 className="mt-3 text-black">{msg}</h2>}
                        <button className="border-2 border-black mx-auto mt-[10%]" onClick={handleBack}>Go Back</button>
                        
                    </div>

                    <div className="w-[60%]">
                        {ls.length!==0 && 
                            <div className=" h-full">
                                <h1 className="text-2xl p-2">Your Applications</h1>
                                <div className="flex flex-col h-full w-full overflow-y-auto 
                                    shadow-inner shadow-2xl shadow-white ">
                                    {ls.map((b,index)=>(
                                        <div key={index} className="bg-[#00778A] text-white m-2 flex flex-col items-start pb-12 rounded-3xl p-3 w-[90%">
                                            <div><label>AppliedOn:</label><span> {b.appliedOn.split("T")[0]}</span></div>
                                            <div><label>From:</label><span> {b.from.split("T")[0]}</span><br/></div>
                                            <div><label>To:</label><span> {b.to.split("T")[0]}</span><br/></div>
                                            <div><label>Reason:</label><span> {b.reason}</span><br/></div>
                                            <div><label>Status:</label><span> {b.status}</span><br/></div>
                                        </div>
                                    

                                ))}
                                </div>
                            </div>
                           
                        }
                    </div>
                </div>}


                
            </div>

        </>
    );
}
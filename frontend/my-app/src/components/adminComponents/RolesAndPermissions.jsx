import react,{useState,useEffect} from 'react';
export function RolesAndPermissions(){
    const [requests,setRequests]= useState([]);
    const [d,setD]=useState({});
    const [showServices,setShowServices] = useState(true);
    const [showBP,setShowBP] = useState(false);
    const [showL,setShowL] = useState(false);
    const [ind,setInd ]=useState('');
    function getGetRequests(signal) {
        return async(req,res)=>{
            try{
                const res = await fetch("http://localhost:4000/service/getRequests",{
                    method:'GET',
                    headers:{
                        "Content-Type":"application/json",
                    },
                    credentials:"include",
                });
                const data = await res.json();
                setRequests(data);
            }catch(e){
                console.log("Error at getGetRequests,RolesAndPermissions.jsx: ",e);
            }
        };
    }
    useEffect(()=>{
        const controller = new AbortController();
        const signal = controller.signal;
        const getRequests = getGetRequests(signal);
        getRequests();
        return ()=>{

            const path = sessionStorage.getItem("path") || "";
            const newPath = path.substring(0,path.lastIndexOf('/'));
            sessionStorage.setItem("path",newPath);
            controller.abort();
        }
    },[]);
    async function handleService(r,index){
        try{
            
            const res = await fetch("http://localhost:4000/service/getReq",{
                method:'POST',
                headers:{
                    "Content-Type":"application/json",
                },
                credentials:"include",
                body:JSON.stringify({r}),
            });
            const data = await res.json();
            if(res.status===200) {
            // if(r.reqType==="busspass") setBP(data);
            // else if(r.reqType==="leaves") setL(data);
            const d = data.services[`${r.reqType}`][0];
            d.id=data.id;
            setD(d);
            show(r.reqType);
            setInd(index);
            console.log("REQ ",r.reqType);
            // console.log("Data:  ",d);
            // console.log("D:  ",data);
            }
            else console.log("RequestStatus: ",res.status," at handelService,RolesAnd Permissions.jsx");
        }catch(e){
            console.log("Error at handelService,RolesAnd Permissions.jsx: ",e);
        }
    }
    async function handleAction(action,r){
        try{
            console.log("HI");
            const res = await fetch("http://localhost:4000/service/reqAction",{
                method:'POST',
                headers:{
                    "Content-Type":"application/json",
                },
                credentials:"include",
                body:JSON.stringify({r,action}),
            });
            if(res.status===200){
                const getRequests = getGetRequests();
                getRequests();
                console.log(`${action} Successfull`);
            }
            else {
                console.log("RequestStatus: ",res.status," at handelAction,RolesAnd Permissions.jsx");
            }
        }catch(e){
            console.log("Error at handelAction,RolesAnd Permissions.jsx: ",e);
            
        }
    }
    function show(reqType) {
        if(reqType==="busspass") {
            setShowBP(true);
            setShowL(false);
        }else if(reqType==="leaves") {
            setShowL(true);
            setShowBP(false);
        }
        setShowServices(false);
    }
    function handleBack(){
        setShowL(false);
        setShowBP(false);
        setShowServices(true);
    }
    return (
        <>
          <div className="w-full min-h-screen bg-gray-200">
            {requests.length !== 0 && (
              <div>
                <h1 className="text-4xl font-bold text-[#00778A] mb-12">Student Requests</h1>
                <div className="grid gap-6 md:grid-cols-2 w-[90%] mx-auto">
                  {requests.map((r, index) => (
                    <div key={index}  className={`flex flex-row gap-2 ${ind===index?'bg-white':''}`}>
                      <div onClick={() => handleService(r, index)} className=" rounded-2xl p-6 shadow-md flex flex-col items-start bg-white">
                        <div className="text-[#00778A] font-semibold text-lg mb-2">{r.reqType} Request</div>
      
                        <p><span className="font-semibold">Student ID:</span> {r.id}</p>
                        <p><span className="font-semibold">Applied On:</span> {r.appliedOn}</p>
                        <div className="flex gap-4 mt-4">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAction('Approve', r);
                            }}
                            className="bg-green-500 text-white px-4 py-2 rounded-full hover:bg-green-600 transition"
                          >
                            Approve
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAction('Reject', r);
                            }}
                            className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 transition"
                          >
                            Reject
                          </button>
                        </div>
                      </div>
      
                      {index === ind && (
                        <div className="flex-1 rounded-2xl">
                          {showBP && (
                            <div className="flex flex-col items-start p-6">
                              <h1 className="text-[#00778A] font-semibold text-lg mb-2">Details</h1>
                              
                              {/* <p>Student_id: {d.id}</p> */}
                              <p><span className="font-semibold">Address:</span> {d.address}</p>
                              <p><span className="font-semibold">No.Of Days:</span> {d.nod}</p>
                              
                            </div>
                          )}
                          {showL && (
                            
                            <div className="flex flex-col items-start p-6">
                                <h1 className="text-[#00778A] font-semibold text-lg mb-2">Details</h1>

                                {/* <p>Student ID: {d.id}</p> */}
                                <p><span className="font-semibold">From:</span> {d.from?.slice(0, 10)}</p>
                                <p className="flex flex-row gap-6"><span className="font-semibold ">To:</span> {d.to?.slice(0, 10)}</p>
                                <p><span className="font-semibold">Reason:</span> {d.reason}</p>
                            </div>

                              
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </>
      );
}     
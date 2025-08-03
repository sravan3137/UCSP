import React,{useState,useEffect} from "react";
import {useNavigate,Navigate} from 'react-router-dom';
import {useDispatch,useSelector} from 'react-redux';
import {changeRole,changeId} from '../slices/userSlice.js';
// const user = {
//   name: "John Doe",
//   email: "johndoe@example.com",
//   phone: "+91-9876543210",
//   role: "Student",
// };

export function Profile() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const role= useSelector(state=>state.user.role);
    const id= useSelector(state=>state.user.id);
    const [user,setUser] = useState({});
    const [msg,setMsg]= useState("");
    function getGetDetails(signal) {
      return async(req,res)=>{
        try{
          console.log("f1");
          const red = await fetch("http://localhost:4000/common/userDet",{
            method:'POST',
            headers:{
              "Content-Type":"application/json",
            },
            credentials:"include",
            body:JSON.stringify({id,role}),
            
          });
          const data= await red.json();
          console.log(1);
          if(red.status===200) {
            
            console.log("Dd: ",data.det);
            if(data.det) setUser(data.det);
            console.log(data.message);
            setMsg("");
          }
          else {
            console.log("Error Found: ",data.message);
            setMsg("Cannot Get Details Of You");
          }
        }catch(e){
          console.log("Error at Profile.jsx ",e);
        }
      }
    }
    useEffect(()=>{
      const controller = new AbortController();
      const signal = controller.signal;
      const getDetails = getGetDetails(signal);
      getDetails();
      return ()=>{
        controller.abort();
      }
    },[])
    async function handleLogout() {
        try{
            
            const res = await fetch("http://localhost:4000/user/logout",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json",
                },
                credentials:"include",
                body:JSON.stringify({}),
            });
            const data = await res.json();
            if(data.message && (data.message==="Invalid Token" || data.message==="unauthorized")) {
                return <Navigate to="/unauthorised" replace/>
            }
            dispatch(changeRole({role:''}));
            dispatch(changeId({id:''}));
            navigate('/register');
           
            
        }catch(e){
            console.log("Error at handleLogout in Profile.jsx ",e);
        }
    }

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        {/* Avatar Circle */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-full bg-[#00778A] flex items-center justify-center text-white text-3xl font-bold">
            {user.name && user.name[0]}
          </div>
        </div>

        {/* User Info */}
        <h2 className="text-center text-2xl font-bold text-[#00778A] mb-2">{user.name}</h2>
        <p className="text-center text-gray-500 mb-6">{user.role}</p>

        <div className="space-y-4 text-gray-700">
          <div>
            <label className="block text-sm font-medium text-gray-600">Email</label>
            <div className="mt-1 p-2 border border-gray-300 rounded-md bg-gray-100">{user.email}</div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600">Phone Number</label>
            <div className="mt-1 p-2 border border-gray-300 rounded-md bg-gray-100">{user.phno}</div>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-[30%] mt-6 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-md transition"
        >
          Logout
        </button>
        <p className="text-red-400">{msg}</p>
      </div>
    </div>
  );
};



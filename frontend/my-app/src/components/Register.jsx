import react,{useState,useEffect} from 'react';
import {useForm,useWatch} from 'react-hook-form';
import {useNavigate} from 'react-router-dom';
import {changeRole,changeId} from '../slices/userSlice.js';
import {useDispatch,useSelector} from 'react-redux';
import AdminLogo from '../assets/adminLogo.svg?react';
import FacultyLogo from '../assets/facultyLogo.svg?react';
import StudentLogo from '../assets/studentLogo.svg?react';
export function Register() {
    const navigate=useNavigate();
    const dispatch = useDispatch();
    const {
        register,
        watch,
        control,
        formState:{errors,touchedFields},
        handleSubmit,
        reset,
        trigger,
        setValue,
        
    }= useForm({mode:"onTouched"});
    const formValues = useWatch({control}); //Watches all Form Data


    // const savedData = JSON.parse(sessionStorage.getItem("formData") || "{}");
    const [role,setRole] = useState("");
    const [errMsg,setErrMsg] = useState("");
    // const [login,setLogin] = useState(savedData.login!==undefined? savedData.login: true);
   
    const [showPassword,setShowPassword]= useState(false);
    // const [showCPassword,setShowCPassword]= useState(false);
    // const [showLPassword,setShowLPassword]= useState(false);
    const [submitted,setSubmitted]=useState(false);
    
    // const [roleInfo,setRoleInfo] = useState(false);
    // const [passInfo,setPassInfo] = useState(false);
    // const [personalInfo,setPersonalInfo] = useState(true);
    // const [msg,setMsg] = useState("");
    // const [erMsg,setErMsg]=useState("");
    
    // const fieldCodes = [{field:"Data Structures",code:"DS"},{field:"Python",code:"P"},{field:"Java",code:"J"},
    //                         {field:"C",code:"C"},{field:"C++",code:"CPP"},{field:"Database Management System",code:"DBMS"},
    //                             {field:"Operating Systems",code:"OS"},{field:"Computer Organization",code:"CO"}];

    // const password = watch('password');
    // const [loggedIn,setLoggedIn] = useState(()=>sessionStorage.getItem("loggedIn"));
    // useEffect(()=>{
        
    //     console.log("loggedIn: ",loggedIn);
    //     console.log(sessionStorage.getItem("path"));
    //     if(loggedIn==="true") {
    //         const id = sessionStorage.getItem("id");
    //         console.log("bId: ",id);
    //         if(id==undefined) sessionStorage.setItem("id",formValues[`${role}_id`]);
    //         dispatch(changeRole({role:role}));
    //         dispatch(changeId({id: formValues[`${role}_id`]}));
    //         reset();
    //         navigate(`/${role}Dashboard`); 
    //     }
    // },[loggedIn]);
    // useEffect(()=>{
    //     const savedFormData = JSON.parse(sessionStorage.getItem("formData")  || "{}");
    //     console.log("FormData: ",savedFormData);
    //     if(savedFormData.login!==undefined) {
    //         setLogin(savedFormData.login);
    //     }
    //     if(savedFormData && savedFormData.login!==true) {
    //         Object.entries(savedFormData).forEach(([key,value])=>{
    //             setValue(key,value);
    //         });
    //         // trigger();
    //         const role =savedFormData.role;
    //         dispatch(changeRole({role:role}));
    //         dispatch(changeId({id:savedFormData[`${role}_id`]}));
            
    //         console.log()
    //     }
        
        
    // },[])
    
    // useEffect(()=>{
    //     if(formValues.length!==0) {
    //         const {password,cpassword,lpassword, ...formData} = formValues;
            
            
    //         const fullData = {
    //             ...formData,
    //             role,
    //             login,
    //         }
    //         sessionStorage.setItem("formData",JSON.stringify(fullData));
    //     }
    // },[formValues,role,login]);
    useEffect(()=>{
        const timeout = setTimeout(()=>{
            setValue('password','');
        },1*60*1000); //reset confidentials after 5 mins
        return ()=>clearTimeout(timeout);
    });
    // function showFieldCodes() {
    //     navigate("/fieldCodes",{state:fieldCodes});
    // }
    // async function handleRole(newRole) {
    //    reset({
    //     role,
    //     login,
    //     name:formValues.name,
    //     email:formValues.email,
    //     phno:formValues.phno,
    //    });
    //    await trigger();
    //    dispatch(changeRole(newRole));
    //     setRole(newRole);
    //     setValue("role",newRole);
    // }
    // function handleSwitch(login){
    //    reset({login,role})
    //     setLogin(!login);
    //     setValue("login",!login);
    //     // console.log("Clicked: ",login);
    // }
    function handleError() {

    }
    async function handleEntry(fdata) {
        try{
            console.log("F: ",fdata);
            // if(role==="") {
            //     setErMsg("Please Select Your Role First");
            //     return;
            // }
            // setErMsg("");
            
            // const fdata = sessionStorage.getItem("formData");
            // const res = await fetch(`http://localhost:4000/user/${login?"login":"signup"}` ,{
            
            const res = await fetch(`http://localhost:4000/user/login` ,{
                method : 'POST',
                headers :{
                    "Content-Type":"application/json",
                },
                credentials:"include",
                body:JSON.stringify({fdata,role}),
            });
            console.log(1);
            const data = await res.json();
            console.log("DM: ",data.message);
            if(res.status===200) {
                // setMsg(data.message);
                // if(login) {
                    // sessionStorage.setItem("loggedIn",true);
                    // sessionStorage.setItem("id",fdata[`${role}_id`]);
                    // setLoggedIn("true");

                // }
                console.log("D: ",data);
                dispatch(changeId({id:data.id}));
                dispatch(changeRole({role:data.role}));
                console.log("LOGIn SUCCESSFULL");
                navigate(`/${data.role}Dashboard`);
            }
            else {
                // const firstKey = Object.keys(data.errors)[0];
                // const firstValue = data.errors[firstKey];
                // setMsg(firstValue.message);
                
                // console.log("msg: ",data.message,"path: ",data.path);
                // console.log(data.errors);
                console.log("ERR: ",data.message);
               setErrMsg(data.message);
            }
            
        }
        catch(e) {
            
            console.log("Error at fetch register/login, ",e);
        }
        finally{
            setSubmitted(true);
        }
    }
    // function handleNext1(){
    //     setPersonalInfo(false);
    //     setRoleInfo(true);
    // }
    // function handleNext2(){
    //     setRoleInfo(false);
    //     setPassInfo(true);
    //     console.log(errors);
    // }
    // function handlePrev1(){
    //     setPersonalInfo(true);
    //     setRoleInfo(false);
    // }
    // function handlePrev2(){
    //     setRoleInfo(true);
    //     setPassInfo(false);
    // }
    // function handleError(){
        
        // console.log("error occured: ",errors);
    // }
    const inputStyles = "w-full p-2 border border-gray-300 rounded focus:outline-blue-400";
    return(
        <>
            
            {/* <div className="border-2 border-black flex flex-col bg-gray-700 text-white rounded-3xl h-[95%] my-5 md:ml-10 m-auto sm:w-[50%] w-[90%]">
                <div className="bg-blue-400 rounded-3xl">
                <h1 className="my-4 text-3xl">Registration</h1>
                <div className="bg-gray-700"> */}
           
            
            {/* </div> */}
            {/* </div> */}
            {/* </div> */} 



        <div className=" flex-1 flex flex-row items-center justify-center bg-gray-200 p-4 h-full">
            {/* left panel */}
            <div className="relative w-1/2 bg-[#00778A] h-full flex-1">
                <div className="flex flex-row absolute left-12 right-2 top-12 bottom-12 
                    shadow-[5px_5px_15px_rgba(0,0,0,0.3)] w-[90vw] border-8 border-white/40 rounded-3xl ">
                        {/* left panel */}
                        <div className=" text-white md:w-[43vw] flex flex-col items-center justify-center p-8  w-full">
                        <h1 className="text-4xl font-bold mb-24">UNSC</h1> 
                        {/* circled image */}
                        <div className="relative aspect-square border-dashed border-white/60 border-2 rounded-full
                            w-48 max-w-[400px] max-h-[30vh] mx-auto">
                            {/* Top Avatar */}
                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-[100%]">
                            <AdminLogo className="w-full "/>

                            </div>
                            {/* Left Avatar */}
                            <div className="absolute bottom-4 left-4 w-[100%] transform -translate-x-1/2">
                            <StudentLogo className="w-full  "/>
                            </div>
                            {/* Right Avatar */}
                            <div className="absolute bottom-4 right-4 w-[100%] transform translate-x-1/2">
                                <FacultyLogo className="w-full "/>
                            </div>
                        </div>

                        </div>

                        {/* //  right panel  */}
                        <div className="flex flex-col justify-center items-center w-1/2 mx-auto">
                            <h1 className="mb-12 -ml-[px] text-2xl">Login to your Account</h1>
                            <form onSubmit={handleSubmit(handleEntry,handleError)} onChange={()=>{setSubmitted(false)}} 
                                className="flex flex-col w-[60%]  items-start gap-0  ">
                                <label className="m-0 p-0">ID:</label>
                                <input type="text" placeholder="Your Id" 
                                    className=" m-0 p-0 w-full placeholder:text-sm pl-2 rounded" {...register(`id`,{
                                    pattern:{
                                        value: /^[0-9a-z]{1,}$/,
                                        message: "It must contain atleast 1 Digit",
                                    }
                                })} />
                                {touchedFields[`id`] && errors[`id`] && <><br/><span className="text-red-500 m-0 p-0">{errors[`id`].message}</span><br/> </>}
                                <br/>
                                <label className="m-0 p-0">Password:</label>
                                <div className="relative w-full">
                                <input type={showPassword?"text":"password"} placeholder="password" className=" w-full placeholder:text-sm pl-2 rounded" {...register('lpassword',{
                                    required:"Password is Required",
                                    pattern:{
                                        value:/^(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{3,}$/,
                                        message:"Password must be atleast 3 characters including an alphabet,a digit and a special symbol",
                                    },
                                    
                                })} />
                                <button type="button" onClick={()=>setShowPassword(prev =>!prev)} className="  absolute right-0 h-[100%] rounded">👁️</button>
                                </div>
                                
                                {touchedFields.lpassword && errors.lpassword && <div className="mx-auto w-full "><br/> <span className="text-red-500">{errors.lpassword.message}</span><br/> </div>}
                            

                                <>
                                {submitted && <p className="text-red-500 mt-4 ml-[25%]">{errMsg}</p>}
                                <button type="submit" 
                                    className="bg-[#00778A] text-2xl text-white mt-10 mr-auto rounded w-full hover:bg-green-500 disabled:cursor-not-allowed">
                                        SIGN IN</button>
                                <br/>
                                </>
        
        
                                
                            
                            </form>

                        </div> 
                </div>
                
            </div>
            {/* right panel */}
            <div className="w-1/2 h-full"></div>
        </div>
    </>
    );
    }
// fill="currentColor"]+"



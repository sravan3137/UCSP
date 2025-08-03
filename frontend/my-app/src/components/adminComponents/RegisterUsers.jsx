import react,{useState,useEffect} from 'react';
import {useForm,useWatch} from 'react-hook-form';
import {useNavigate} from 'react-router-dom';
import {useSelector,useDispatch} from 'react-redux';

export function RegisterUsers(){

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
    const formValues = useWatch({control});
    const savedData = JSON.parse(sessionStorage.getItem("formData") || "{}");
    const [role,setRole] = useState("");
    const [showPassword,setShowPassword]= useState(false);
    const [roleInfo,setRoleInfo] = useState(false);
    const [passInfo,setPassInfo] = useState(false);
    const [submitted,setSubmitted] = useState(false);
    const [personalInfo,setPersonalInfo] = useState(true);
    const [msg,setMsg] = useState("");
    const [erMsg,setErMsg]=useState("");
    const fieldCodes = [{field:"Data Structures",code:"DS"},{field:"Python",code:"P"},{field:"Java",code:"J"},
                            {field:"C",code:"C"},{field:"C++",code:"CPP"},{field:"Database Management System",code:"DBMS"},
                                {field:"Operating Systems",code:"OS"},{field:"Computer Organization",code:"CO"}];

    useEffect(()=>{
            const savedFormData = JSON.parse(sessionStorage.getItem("formData")  || "{}");
            
            if(savedFormData ) {
                Object.entries(savedFormData).forEach(([key,value])=>{
                    setValue(key,value);
                });
                setValue(role,savedFormData.role);
                
            }
            trigger();
    },[setValue,trigger]);
    useEffect(()=>{
            if(formValues.length!==0) {
                const {password, ...formData} = formValues;
                
                
                const fullData = {
                    ...formData,
                    role,
                    
                }
                sessionStorage.setItem("formData",JSON.stringify(fullData));
            }
        },[formValues,role]);
        function showFieldCodes() {
                navigate("/fieldCodes",{state:fieldCodes});
        }
        async function handleRole(newRole) {
               reset({
                role,
                
                name:formValues.name,
                email:formValues.email,
                phno:formValues.phno,
               });
               setRole(newRole);
               setRoleInfo(true);
        }      
        function handleError() {
            setErMsg(Object.keys(errors)[0].message);
        }       
        
        
        async function handleEntry(fdata) {
            try{
                if(Object.keys(errors).length!=0) return;
                if(role==="") {
                    setErMsg("Please Select Role First");
                    return;
                }
                setErMsg("");
                
                
                const res = await fetch(`http://localhost:4000/user/signup` ,{
                    method : 'POST',
                    headers :{
                        "Content-Type":"application/json",
                    },
                    credentials:"include",
                    body:JSON.stringify({fdata,role}),
                });
                const data = await res.json();
                setSubmitted(true);
                console.log("DM: ",data.message);
                if(res.status===200) {
                    setMsg(data.message);
                    console.log("REGn SUCCESSFULL");
                    
                }
                else {
                    const firstKey = Object.keys(data.errors)[0];
                    const firstValue = data.errors[firstKey];
                    setMsg(firstValue.message);
                    
                    // console.log("msg: ",data.message,"path: ",data.path);
                    // console.log(data.errors);
                    console.log("ERR: ",data.errors);
                   setErMsg(data.errors);
                }
                
            }
            catch(e) {
                
                console.log("Error at fetch registerUser,adminCOmponents ",e);
            }
            finally{
                setSubmitted(false);
            }
        }
        function handleNext1(){
        setPersonalInfo(false);
        setRoleInfo(true);
    }
    function handleNext2(){
        setRoleInfo(false);
        setPassInfo(true);
        // console.log(errors);
    }
    function handlePrev1(){
        setPersonalInfo(true);
        setRoleInfo(false);
    }
    function handlePrev2(){
        setRoleInfo(true);
        setPassInfo(false);
    }

    return (<>
         <div className="min-h-screen bg-gray-200 p-6 flex items-center justify-center">
                <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-xl">
                <h1 className="text-3xl font-bold text-[#00778A] mb-6 text-center">Register Users</h1>
                
                <form onSubmit={handleSubmit(handleEntry,handleError)} onChange={()=>{setSubmitted(false)}} className="relative">
                {personalInfo && <>
                        {/* <h3 className="border-2 border-white mt-5 text-2xl mb-10 w-full">Personal Info</h3> */}
                    
                    <label className="block mb-1 font-medium text-[#00778A] mt-4 text-left ml-2" >Name:</label>
                    <input type="text" className="w-full border rounded-full px-4 py-2" {...register('name',{
                        required:"Please Enter Your Name",
                    })} />
                    {touchedFields.name && errors.name && <><span className="text-red-500">{errors.name.message}</span><br/></>}

                    <label className="block mb-1 font-medium text-[#00778A] mt-4 text-left ml-2">Email:</label>
                    <input type="email" className="w-full border rounded-full px-4 py-2" {...register('email',{
                        required:"Please enter your emailId",
                        pattern:{
                            value:/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
                            message:"Please enter a valid email Adress",
                        },
                    })} /> <br/>
                    {touchedFields.email && errors.email && <><span className="text-red-500">{errors.email.message}</span><br/> </>}

                    <label className="block mb-1 font-medium text-[#00778A] mt-4 text-left ml-2">Phno:</label>
                    <input type="tel" className="w-full border rounded-full px-4 py-2" {...register('phno',{
                        required:"Please Enter your Phone Number",
                        pattern:{
                            value:/^[0-9]{10,}$/,
                            message:"Enter valid phone number",
                        },
                        minLength:{
                            value:10,
                            message:"Phone number must have 10 digits",
                        },
                        maxLength:{
                            value:10,
                            message:"Phone number must have 10 digits only",
                        }

                    })} /> <br/>
                    {touchedFields.phno &&  errors.phno && <><span className="text-red-500" >{errors.phno.message}</span><br/> </>}
                    
                    <button className="bg-[#00778A] text-white px-5 py-2 mt-4 rounded-full hover:bg-[#005c6a] transition ml-auto disabled:cursor-not-allowed" onClick={handleNext1} 
                        disabled={Object.keys(errors).length!=0} >Next</button>
                    </>}
                {roleInfo  && <div className="my-4 flex-1"> 

                <label className="block mb-2 font-medium text-[#00778A] mt-4 text-left ml-2"> Select Role</label>
                <div className="flex gap-4">
                    <button type="button" onClick={()=>handleRole("Student")} className="px-4 py-2 rounded-full border-2 transition 
                        font-semibold bg-white text-[#00778A] border-[#00778A] hover:bg-[#00778A]/10">Student</button>
                    <button type="button" onClick={()=>handleRole("Faculty")} className="px-4 py-2 rounded-full border-2 transition 
                        font-semibold bg-white text-[#00778A] border-[#00778A] hover:bg-[#00778A]/10">Faculty</button>
                    <button type="button" onClick={()=>handleRole("Admin")} className="px-4 py-2 rounded-full border-2 transition 
                        font-semibold bg-white text-[#00778A] border-[#00778A] hover:bg-[#00778A]/10">Admin</button>
                </div>
                </div>}
                {roleInfo  && <div className="flex-1">
                        {/* <h3 className="text-2xl  border-2 border-white m-10">{role?`${role}`:'Please Select Your Role'}</h3> */}
                        {role==="Student" && 
                        <>
                            <label className="block mb-1 font-medium text-[#00778A] mt-4 text-left ml-2">Year:</label>
                            <input className="w-full border rounded-full px-4 py-2"  id ="year" type="text" {...register('year',{
                                pattern:{
                                    value: /^[1-4]$/,
                                    message: "Must be exactly one digit between 1 and 4",
                                }
                            })} /><br/>
                            {touchedFields.year &&  errors.year && <><span className="text-red-500">{errors.year.message}</span><br/> </>}
    
                            <label className="block mb-1 font-medium text-[#00778A] mt-4 text-left ml-2">Branch:</label>
                            <input className="w-full border rounded-full px-4 py-2" type="text" {...register('branch',{
                                pattern:{
                                    value: /^[A-Z]{2,}$/,
                                    message: "Must be capital letters only",
                                }
                            })} /><br/>
                            { touchedFields.branch && errors.branch && <><span className="text-red-500">{errors.branch.message}</span><br/> </>}
    
                            <label className="block mb-1 font-medium text-[#00778A] mt-4 text-left ml-2">Section:</label>
                            <input  type="text" className="w-full border rounded-full px-4 py-2 mb-12" {...register('section',{
                                pattern:{
                                    value: /^[A-Z]$/,
                                    message: "Must be capital letter only",
                                }
                            })} /><br/>
                            {touchedFields.section && errors.section && <><span className="text-red-500">{errors.section.message}</span><br/> </>}
    
                        </>
                       }
    
                    {role==="Faculty" && 
                        <>
                            
    
                            <label className="block mb-1 font-medium text-[#00778A] mt-4 text-left ml-2">Designation:</label><br/>
                            <input type="text" className="w-full border rounded-full px-4 py-2" {...register('desgn',{
                                pattern:{
                                    value: /^[A-Z]{1,}$/,
                                    message: "Must be capital letters only",
                                }
                            })} /><br/>
                            {touchedFields.desgn && errors.desgn && <><span className="text-red-500">{errors.desgn.message}</span><br/> </>}
    
                            <label className="block mb-1 font-medium text-[#00778A] mt-4 text-left ml-2">Feild:</label>
                            <div className="relative w-full ">
                            <input type="text" className=" w-full border rounded-full px-4 py-2 " {...register('field',{
                                required:[true,"Field Required"],
                                pattern:{
                                    value: /^[A-Z]{1,}$/,
                                    message: "Must be capital letter only"
                                },
                                validate: val => fieldCodes.some(obj => obj.code===val ) || "Enter Valid Feild Code",
                            })} />
                            <button type="button" onClick={showFieldCodes} className="text-[#00778A] absolute right-0.5  h-full  mx-3 rounded-full">Field Codes</button>
                            </div><br/>
                            
                            {touchedFields.field && errors.field && <><span className="text-red-500">{errors.field.message}</span><br/> </>}
    
                        </>
                    }
    
                    {role==="Admin" && 
                        <>
                            
    
                            <label className="block mb-1 font-medium text-[#00778A] mt-4 text-left ml-2">Admin_ID:</label>
                            <input type="text" className="w-full border rounded-full px-4 py-2 mb-12" {...register('admin_id',{
                                required:[true,"Admin_id Required"],
                                pattern:{
                                    value: /^[A-Za-z0-9]{3,}$/,
                                    message: "It must contain Letters And Numbers with atleast 3 Characters",
                                }
                            })} /><br/>
                            {touchedFields.admin_id && errors.admin_id && <><span className="text-red-500">{errors.admin_id.message}</span><br/> </>}
    
                            
    
                        </>
                    }
                    <button className="bg-gray-300 text-gray-800 px-5 py-2  rounded-full hover:bg-gray-400 transition absolute left-3 bottom-0  " onClick={handlePrev1} >Prev</button>   
                    <button className="bg-[#00778A] text-white px-5 py-2  rounded-full hover:bg-[#005c6a] transition absolute right-3 bottom-0 disabled:cursor-not-allowed" onClick={handleNext2} 
                        disabled={Object.keys(errors).length!=0} >Next</button>  
                    <br/>
                    </div>}

                    {passInfo && <>
                    {/* <h3 className="mb-3 text-2xl p-6" >Password Info</h3> */}
                    <label className="block mb-1 font-medium text-[#00778A] mt-4 text-left ml-2" >id:</label>
                    <input type="text" placeholder={`${role==="Admin"?'Please Confirm Admin Id':''}`} className="w-full border rounded-full px-4 py-2" {...register('id',{
                        required:"Please Enter id",
                    })} /><br/>
                    {touchedFields.name && errors.name && <><span className="text-red-500">{errors.name.message}</span><br/></>}
                    <div className="relative flex-1">
                    <label className="block mb-1 font-medium text-[#00778A] mt-4 text-left ml-2">Password:</label>
                    <input type={showPassword?"text":"password"} className="w-full border rounded-full px-4 py-2 mb-12" {...register('password',{
                        required:"Password is Required",
                        pattern:{
                            value:/^(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[a-z\d@$!%*?&]{3,}$/,
                            message:"Password must be atleast 3 characters including an alphabet,a digit and a special symbol",
                        },
                        
                    })} />
                    <button type="button" className="absolute right-2 top-9" onClick={()=>setShowPassword(!showPassword)}>👁️</button></div>
                    <br/>
                    
                    
                    <button className="bg-gray-300 text-gray-800 px-5 py-2 rounded-full hover:bg-gray-400 transition mr-auto mt-2 absolute left-3 bottom-0" onClick={handlePrev2}>Prev</button>
                    
                
                    <button type="submit mt-2" disabled={Object.keys(errors).length!=0}
                    className="bg-[#00778A] text-white px-5 py-2 rounded-full hover:bg-[#005c6a] transition ml-auto disabled:cursor-not-allowed absolute right-3 bottom-0">
                        submit</button><br/>
                    {submitted && <p className="text-red-500">{erMsg}</p>}

                    </>} 
                    {Object.keys(erMsg).length!==0  && <p className="text-red-500">{erMsg[Object.keys(erMsg)[0]].message}</p>}
                    </form>
                    </div>
                    </div>
                    
    </>);
}
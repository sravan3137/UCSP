import react from 'react';
import {useSelector,useDispatch} from 'react-redux';
import {Navigate} from 'react-router-dom';
export function ProtectedComponent({children,allowedRoles}) {
    // sessionStorage.getItem("formData").role 
    // const formData = JSON.parse(sessionStorage.getItem("formData"));
    // const role = formData?.role || '';
    // console.log("FormDataaa: ",sessionStorage.getItem("formData").role);
    // console.log("ProtectedComponent role:", role);
    const role = useSelector(state=>state.user.role);
    const loading = useSelector(state=>state.user.loading);
    if (loading) {
        console.log("LOADING");
        return <div>Loading...</div> 
      }
      console.log("R: ",role," AR: ",allowedRoles);
    if(role==='' ) {
        
        // console.log(useSelector(state=>state.user,loading));
        return <Navigate to="/register" />
    } 
    if(!allowedRoles.includes(role)){
        console.log("R: ",role);
        console.log("AR: ",allowedRoles);
        return <Navigate to="/unauthorised" replace/>
    } 
    return children;
}
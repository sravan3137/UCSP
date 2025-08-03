import react from 'react';
export function RegisterComplaint(){
    useEffect(()=>{
        return ()=>{
            const path = sessionStorage.getItem("path") || "";
            const newPath = path.substring(0,path.lastIndexOf('/'));
            sessionStorage.setItem("path",newPath);

        }
    },[]);
    
    return(
        <>
            <p>Hi</p>
        </>
    );
}
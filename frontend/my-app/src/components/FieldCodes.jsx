import react from 'react';
import {useLocation,useNavigate} from 'react-router-dom';
export function FieldCodes(){
    const location =useLocation();
    const fieldCodes = location.state || [];
    const navigate = useNavigate();
    function goBack() {
        navigate(-1);
    }
    return (
    <>
    <table>
        <thead>
        <tr>
        <th>Field</th>
        <th>Code</th>
        </tr>
        </thead>
        <tbody>
        {fieldCodes.map((fields,i)=>(
            <tr key={i}>
                <td >{fields.field}</td>
                <td>{fields.code}</td>
            </tr>
        ))}
        </tbody>
    </table>
    <button onClick={goBack}>Revert</button>
    </>);
}   
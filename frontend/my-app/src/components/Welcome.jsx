// import react from 'react';
// import {Navigate,useNavigate} from 'react-router-dom'; 
// export function Welcome() {
//     const navigate = useNavigate();
//     function goToRegister() {
//         navigate("/register");
//     }
//     return(
//         <>
//             <p className="text-3xl font-bold text-green-500">Welcome To UNIFIED CAMPUS SERVICE PORTAL</p>


//             <button onClick={goToRegister} className="bg-blue-300 rounded radius-xl px-4 py-2 mt-3 
//                             hover:bg-blue-500">Register HERE</button>
            
//         </>
//     );
// }
import React from 'react';
import CardSwap,{Card} from './CardSwap';
import {Navigate,useNavigate} from 'react-router-dom'; 
import screenshot1 from '../assets/screenshot1.png';
import screenshot2 from '../assets/screenshot2.png';
import screenshot3 from '../assets/screenshot3.png';
import screenshot4 from '../assets/screenshot4.png';


const screenshots = [
  {
    title: 'Dashboard Overview',
    description: 'Track everything in one place.',
    image: 'https://via.placeholder.com/400x250?text=Dashboard',
  },
  {
    title: 'Faculty Management',
    description: 'Handle faculty profiles and assignments.',
    image: 'https://via.placeholder.com/400x250?text=Faculty',
  },
  {
    title: 'Student Sections',
    description: 'Visualize and manage students by section.',
    image: 'https://via.placeholder.com/400x250?text=Sections',
  },
  {
    title: 'Admin Tools',
    description: 'Configure system-wide settings easily.',
    image: 'https://via.placeholder.com/400x250?text=Admin+Tools',
  },
];

export function Welcome() {
    const navigate = useNavigate();
    function goToRegister() {
        navigate("/register");
    }
  return (
    <div className="min-h-screen bg-gray-100 flex flex-row  px-6 py-10 relative">
      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-10 max-w-7xl w-full">
        
        {/* Left Panel - Welcome Text + Register */}
        <div className="flex flex-col justify-center space-y-6">
          <h1 className="text-4xl font-bold text-[#00778A]">Welcome to UCSP</h1>
          <p className="text-gray-700 text-lg">
            Unified Campus Services Portal for Students, Faculty, and Admins.
            Access all campus services in one place.
          </p>
          <button className="w-fit bg-[#00778A] text-white px-6 py-3 mx-auto rounded-md font-semibold hover:bg-[#005f6b] transition" onClick={goToRegister}>
            Get Started
          </button>
        </div>

        {/* Right Panel - Screenshot Showcase using CardSwap */}
        
<div className="self-start">
<div style={{ height: '600px', position: 'absolute' }} className="absolute right-52 -top-8 bg-white">
  <CardSwap
    cardDistance={60}
    verticalDistance={70}
    delay={5000}
    pauseOnHover={true}
    
  >
    <Card onClick={goToRegister}>
      <img src={screenshot1} alt="Screenshot 1" className="w-full h-full object-contain rounded-xl" />
    </Card>
    <Card onClick={goToRegister}>
      <img src={screenshot2} alt="Screenshot 2" className="w-full h-full object-contain rounded-xl" />
    </Card>
    <Card onClick={goToRegister}>
      <img src={screenshot3} alt="Screenshot 3" className="w-full h-full object-contain rounded-xl" />
    </Card>
    <Card onClick={goToRegister}>
      <img src={screenshot4} alt="Screenshot 4" className="w-full h-full object-contain rounded-xl" />
    </Card>
  </CardSwap>
</div>
</div>
      </div>
    </div>
  );
};



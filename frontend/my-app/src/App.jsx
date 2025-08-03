import react,{Suspense,useEffect,useState} from 'react';
import './App.css';
import {BrowserRouter as Router,Routes,Route,Navigate} from 'react-router-dom';

import {Register} from './components/Register.jsx';
import {Welcome} from './components/Welcome.jsx';
import {FieldCodes} from './components/FieldCodes.jsx';
import {StudentDashboard} from './components/studentComponents/StudentDashboard.jsx';
import {FacultyDashboard} from './components/facultyComponents/FacultyDashboard.jsx';
import {AdminDashboard} from './components/adminComponents/AdminDashboard.jsx';
import {StudentNavbar} from './components/studentComponents/StudentNavbar.jsx';
import {FacultyNavbar} from './components/facultyComponents/FacultyNavbar.jsx';
import {AdminNavbar} from './components/adminComponents/AdminNavbar.jsx';
import {ProtectedComponent} from './components/ProtectedComponent.jsx';
import {Unauthorised} from './components/Unauthorised.jsx';
import {PageWrapper} from './components/componentStore/PageWrapper.jsx';
import {ViewAttendance} from './components/studentComponents/ViewAttendance.jsx';
import {PostAttendance} from './components/facultyComponents/PostAttendance.jsx';
import {ViewAssignments} from './components/studentComponents/ViewAssignments.jsx';
import {PostAssignments} from './components/facultyComponents/PostAssignments.jsx';
import {ViewGrades} from './components/studentComponents/ViewGrades.jsx';
import {PostGrades} from './components/facultyComponents/PostGrades.jsx';
import {Post} from './components/facultyComponents/Post.jsx';
import {Classes} from './components/facultyComponents/Classes.jsx';
import {ApplyServices} from './components/studentComponents/ApplyServices.jsx';
import {RegisterComplaint} from './components/studentComponents/RegisterComplaint.jsx';
import {ServiceRequests} from './components/facultyComponents/ServiceRequests.jsx';
import {UserAnalytics} from './components/adminComponents/UserAnalytics.jsx';
import {Announcements} from './components/adminComponents/Announcements.jsx';
import {RegisterUsers} from './components/adminComponents/RegisterUsers.jsx';
import {RolesAndPermissions} from './components/adminComponents/RolesAndPermissions.jsx';

import {Navbar} from './components/Navbar.jsx';
import {Profile} from './components/Profile.jsx';
import {PIcon} from './components/PIcon.jsx';
import {useDispatch,useSelector} from 'react-redux';
import {changeRole,changeId,setLoading} from './slices/userSlice.js';
import {useNavigate} from 'react-router-dom';
import {CircleUser} from "lucide-react";
import { Link } from 'react-router-dom';




function App() {
  const dispatch = useDispatch();
  const loading = useSelector(state=>state.user.loading);
  
  const [un,setUn] = useState(false);
  function getGetJwt(signal) {
    return async (req,res)=>{
      try{
        dispatch(setLoading({loading:true}));
        // sessionStorage.clear();
        const res = await fetch("http://localhost:4000/common/jwt",{
          method:'GET',
          credentials:"include",
        });
        
        const data = await res.json();
        console.log(data.status);
        // console.log("D: ",data);
        
        console.log("M: ",data.message);
        // console.log("dr: ",data.info.role);
        if(data.info) {
          dispatch(changeRole({role:data.info.role}));
          dispatch(changeId({id:data.info.id}));
          
        }
      }catch(e) {
        console.log("ERROR AT APP.jsx ,getGetJwt",e);
      }finally{
        dispatch(setLoading({loading:false}));
      }
    }
  }
  useEffect(()=>{
    const controller = new AbortController();
    const signal = controller.signal;
    const getJwt = getGetJwt(signal);
    getJwt();
    return ()=>{
      controller.abort();
    }
  },[])
  if(loading) return <div>Loading...</div>;
  return (
    <div className="App relative h-full w-full">
      
      
      <Router>

      
        <Routes>
          <Route path="/" element={<Welcome/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/fieldCodes" element={<FieldCodes/>} />
          {/* <Route path="/picon" element={<PIcon/>}/> */}
          <Route element={<Navbar/>}>
          
          <Route path="/profile" element={
            <ProtectedComponent key="100" allowedRoles={['Student','Faculty','Admin']} >
              <Profile/>
            </ProtectedComponent>
          } />
          <Route path="/StudentDashboard" element={
            <ProtectedComponent key="2" allowedRoles={['Student']} >
              <StudentDashboard/>
            </ProtectedComponent>
          } />

          <Route path="/FacultyDashboard" element={
            <ProtectedComponent key="3" allowedRoles={['Faculty']} >
              <FacultyDashboard/>
            </ProtectedComponent>
          } />

          <Route path="/AdminDashboard" element={
            <ProtectedComponent key="4" allowedRoles={['Admin']} >
              <AdminDashboard/>
            </ProtectedComponent>
          } />

          {/* STUDENT ROUTES */}
          <Route path="/viewAttendance" element={
            <Suspense fallback={<div className="text-center mt-10">Loading...</div>}>
              <PageWrapper>
                <ProtectedComponent key="5" allowedRoles={['Student']} >
                  <ViewAttendance/>
                </ProtectedComponent>
              </PageWrapper>
            </Suspense>
          } />

          <Route path="/viewGrades" element={
            <Suspense fallback={<div className="text-center mt-10">Loading...</div>}>
              <PageWrapper>
                <ProtectedComponent key="6" allowedRoles={['Student']} >
                  <ViewGrades/>
                </ProtectedComponent>
              </PageWrapper>
            </Suspense>
          } />
          <Route path="/viewAssignments" element={
            <Suspense fallback={<div className="text-center mt-10">Loading...</div>}>
              <PageWrapper>
                <ProtectedComponent key="7" allowedRoles={['Student']} >
                  <ViewAssignments/>
                </ProtectedComponent>
              </PageWrapper>
            </Suspense>
          } />
          <Route path="/applyServices" element={
            <Suspense fallback={<div className="text-center mt-10">Loading...</div>}>
              <PageWrapper>
                <ProtectedComponent key="8" allowedRoles={['Student']} >
                  <ApplyServices/>
                </ProtectedComponent>
              </PageWrapper>
            </Suspense>
          } />
           <Route path="/registerComplaint" element={
            <Suspense fallback={<div className="text-center mt-10">Loading...</div>}>
              <PageWrapper>
                <ProtectedComponent key="9" allowedRoles={['Student']} >
                  <RegisterComplaint/>
                </ProtectedComponent>
              </PageWrapper>
            </Suspense>
          } />

          {/* FACULTY ROUTES */}

          <Route path="/classes" element={
            <Suspense fallback={<div className="text-center mt-10">Loading...</div>}>
              <PageWrapper>
                <ProtectedComponent key="10" allowedRoles={['Faculty']} >
                  <Classes/>
                </ProtectedComponent>
              </PageWrapper>
            </Suspense>
          } />

          <Route path="/post" element={
            <Suspense fallback={<div className="text-center mt-10">Loading...</div>}>
              <PageWrapper>
                <ProtectedComponent key="11" allowedRoles={['Faculty']} >
                  <Post/>
                </ProtectedComponent>
              </PageWrapper>
            </Suspense>
          } />

          <Route path="/postAttendance" element={
            <Suspense fallback={<div className="text-center mt-10">Loading...</div>}>
              <PageWrapper>
                <ProtectedComponent key="12" allowedRoles={['Faculty']} >
                  <PostAttendance/>
                </ProtectedComponent>
              </PageWrapper>
            </Suspense>
          } />

          <Route path="/postGrades" element={
            <Suspense fallback={<div className="text-center mt-10">Loading...</div>}>
              <PageWrapper>
                <ProtectedComponent key="13" allowedRoles={['Faculty']} >
                  <PostGrades/>
                </ProtectedComponent>
              </PageWrapper>
            </Suspense>
          } />
          <Route path="/postAssignments" element={
            <Suspense fallback={<div className="text-center mt-10">Loading...</div>}>
              <PageWrapper>
                <ProtectedComponent key="14" allowedRoles={['Faculty']} >
                  <PostAssignments/>
                </ProtectedComponent>
              </PageWrapper>
            </Suspense>
          } />
          <Route path="/serviceRequests" element={
            <Suspense fallback={<div className="text-center mt-10">Loading...</div>}>
              <PageWrapper>
                <ProtectedComponent key="15" allowedRoles={['Faculty']} >
                  <ServiceRequests/>
                </ProtectedComponent>
              </PageWrapper>
            </Suspense>
          } />

          {/* ADMIN ROUTES */}
          
          <Route path="/registerUsers" element={
            <Suspense fallback={<div className="text-center mt-10">Loading...</div>}>
              <PageWrapper>
                <ProtectedComponent key="16" allowedRoles={['Admin']} >
                  <RegisterUsers/>
                </ProtectedComponent>
              </PageWrapper>
            </Suspense>
          } />

          <Route path="/userAnalytics" element={
            <Suspense fallback={<div className="text-center mt-10">Loading...</div>}>
              <PageWrapper>
                <ProtectedComponent key="17" allowedRoles={['Admin']} >
                  <UserAnalytics/>
                </ProtectedComponent>
              </PageWrapper>
            </Suspense>
          } />

          <Route path="/rolesAndPermissions" element={
            <Suspense fallback={<div className="text-center mt-10">Loading...</div>}>
              <PageWrapper>
                <ProtectedComponent key="18" allowedRoles={['Admin']} >
                  <RolesAndPermissions/>
                </ProtectedComponent>
              </PageWrapper>
            </Suspense>
          } />
          <Route path="/announcements" element={
            <Suspense fallback={<div className="text-center mt-10">Loading...</div>}>
              <PageWrapper>
                <ProtectedComponent key="19" allowedRoles={['Admin']} >
                  <Announcements/>
                </ProtectedComponent>
              </PageWrapper>
            </Suspense>
          } />
          
          </Route>




          
          <Route path="/unauthorised" element={<Unauthorised/>} />
        </Routes>
      </Router>
      
    </div>
  );
}

export default App;

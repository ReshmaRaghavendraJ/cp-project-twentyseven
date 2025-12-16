import Home from './Components/Home';
import About from './Components/About';
import Login from './Components/Login';
import Contact from './Components/Contact';
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import Admindashboard from './Components/Admindashboard';
import Employerdashboard from './Components/Employerdashboard';
import Userdashboard from './Components/Userdashboard';
import Empregister from './Components/Empregister';
import Userregister from './Components/Userregister';
import { ToastContainer } from 'react-toastify';
import Approveemployers from './Components/Approveemployers';
import Viewstatus from './Components/Viewstatus';
import Postparttimejobs from './Components/Postparttimejobs';
import Addjobtypes from './Components/Addjobtypes';
import Viewparttimejobs from './Components/Viewparttimejobs';
import Applyparttimejobs from './Components/Applyparttimejobs';
import Addprofile from './Components/Addprofile';
import Viewappliedusers from './Components/Viewappliedusers';
import Viewjobappliedusers from './Components/Viewjobappliedusers';
import Trackappstatus from './Components/Trackappstatus';
import Updatepasswd from './Components/Updatepasswd';
import Updatepassword from './Components/Updatepassword';
import Generatescores from './Components/Generatescores';
import Viewjobscores from './Components/Viewjobscores';
import Viewscores from './Components/Viewscores';

export default function App() {
  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}/>
         <Route path="/Empregister" element={<Empregister/>}/>
           <Route path="/Userregister" element={<Userregister/>}/>
          <Route path="/About" element={<About/>}/>
           <Route path="/Contact" element={<Contact/>}/>
            <Route path="/Login" element={<Login/>}/>

            <Route path="Admindashboard" element={<Admindashboard/>}>
            <Route path="Addjobtypes" element={<Addjobtypes/>}/>
            <Route path="Approveemployers" element={<Approveemployers/>}/>
            <Route path="Viewparttimejobs" element={<Viewparttimejobs/>}/>
            <Route path="Viewappliedusers" element={<Viewappliedusers/>}/>
            <Route path="Generatescores" element={<Generatescores/>}/>
            </Route>

            <Route path="Employerdashboard" element={<Employerdashboard/>}>
            <Route path="Viewstatus" element={<Viewstatus/>}/>
            <Route path="Postparttimejobs" element={<Postparttimejobs/>}/>
            <Route path="Viewjobappliedusers" element={<Viewjobappliedusers/>}/>
            <Route path="Viewjobscores" element={<Viewjobscores/>}/>
            <Route path="Updatepassword" element={<Updatepassword/>}/>
            </Route>

             <Route path="Userdashboard" element={<Userdashboard/>}>
             <Route path="Addprofile" element={<Addprofile/>}/>
             <Route path="Applyparttimejobs" element={<Applyparttimejobs/>}/>
             <Route path="Trackappstatus" element={<Trackappstatus/>}/>
             <Route path="Viewscores" element={<Viewscores/>}/>
              <Route path="Updatepasswd" element={<Updatepasswd/>}/>
            </Route>
        </Routes>
        <ToastContainer/>
    </Router>
    </>
  )
}

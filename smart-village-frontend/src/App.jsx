import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Register from './pages/Register';
import SchemeDetails from './pages/SchemeDetails';
import Home from './pages/Home';
import FindScheme from './pages/FindScheme';
import AdminAnnouncements from './pages/admin/announcements/AdminAnnouncements';
import AdminDashboard from "./pages/admin/AdminDashboard";
import AddAnnouncement from './pages/admin/announcements/AddAnnouncement';
import AdminSchemes from './pages/admin/schemes/AdminSchemes';
import AddScheme from './pages/admin/schemes/addScheme';
import ApplyScheme from './pages/citizen/ApplyScheme';
import AddComplaint from './pages/citizen/AddComplaint';
import AdminComplaints from './pages/admin/complaints/AdminComplaints';
import MyComplaints from './pages/citizen/MyComplaints';
import CitizenDashboard from './pages/citizen/CitizenDashboard';
import MyApplications from './pages/citizen/MyApplications';
import AdminUsers from "./pages/admin/users/AdminUsers";


function App() {
  return (
    <div>
      <h1>Smart-village-management</h1>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/scheme/:id" element={<SchemeDetails />} />
        <Route path='/Login' element={<Login />} />
        <Route path='/Dashboard' element={<Dashboard />} />
        <Route path='/Register' element={<Register />} />
        <Route path="/find-scheme" element={<FindScheme />} />
        <Route path="/admin" element={<AdminDashboard />} />
       <Route path="/admin/announcements/add" element={<AddAnnouncement />} />
       <Route path="/admin/announcements" element={<AdminAnnouncements />} />
       <Route path="/admin/schemes" element={<AdminSchemes />} />
      <Route path="/admin/schemes/add" element={<AddScheme />} />
       <Route path="/apply/:id" element={<ApplyScheme />} />
       <Route path="/complaint/add" element={<AddComplaint />} />
       <Route path="/admin/complaints" element={<AdminComplaints />} />
       <Route path="/my-complaints" element={<MyComplaints />} />
       <Route path="/citizen" element={<CitizenDashboard />} />
       <Route path="/my-applications" element={<MyApplications />} />
       <Route path="/admin/users" element={<AdminUsers />} />
      </Routes>


    </div>
  )
}
export default App;
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import WebSite from '../layouts/WebSite'
import DefultError from '../component/Errors/DefultError'
import PrivateRoute from './PrivateRoute'
import Dashboard from '../layouts/Dashboard'
import DashError from '../component/Dashboard/DashError'
import Unauthorized from './Unauthorized'
import Requestauth from '../pages/auth/Requestauth'
import VerifyLink from '../pages/auth/VerifyLink'
import Users from '../pages/Dashboard/Users/Users'
import VIewUser from '../pages/Dashboard/Users/VIewUser'
import Roles from '../pages/Dashboard/Roles/Roles'
import Settings from '../pages/Settings/Settings'
import Patients from '../pages/Dashboard/Patients/Patients'
import ViewPatient from '../pages/Dashboard/Patients/ViewPatient'


function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<WebSite />} >
                    <Route path='*' element={<DefultError />} />
                    <Route index element={<Requestauth />} />
                    <Route path='/verify-link' element={<VerifyLink /> } />
                    <Route path='/unauthorized' element={<Unauthorized /> } /> 
                </Route>

                <Route path='/dashboard/' element={<PrivateRoute roles={['super_admin', 'admin', 'doctor', 'patient', 'staff']} ><Dashboard /></PrivateRoute>}>
                    <Route path='*' element={<PrivateRoute roles={['super_admin', 'admin', 'doctor', 'patient', 'staff']} ><DashError /></PrivateRoute>} />
                    <Route path='settings' element={<PrivateRoute roles={['super_admin', 'admin', 'doctor', 'patient', 'staff']} ><Settings /></PrivateRoute>} />
                

                    {/* <Route index element={<PrivateRoute roles={['super_admin', 'admin', 'doctor', 'patient', 'staff']} ><DashHome /></PrivateRoute> } /> */}
                    <Route path='users' element={<PrivateRoute roles={['super_admin', 'admin', 'staff']} ><Users /></PrivateRoute>} />
                    <Route path='user/:id' element={<PrivateRoute roles={['super_admin', 'admin', 'staff']} ><VIewUser /></PrivateRoute>} />
                    <Route path='roles' element={<PrivateRoute roles={['super_admin', 'admin', 'staff']} ><Roles /></PrivateRoute>} />
                    
                    <Route path='patients' element={<PrivateRoute roles={['super_admin', 'admin', 'doctor', 'staff']} ><Patients /></PrivateRoute>} />
                    <Route path='view-patient/:id' element={<PrivateRoute roles={['super_admin', 'admin', 'doctor', 'staff']} ><ViewPatient /></PrivateRoute>} />
                    
                
                </Route>


            </Routes>
        </BrowserRouter>
    )
}

export default App

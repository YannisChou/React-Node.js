
import {  Routes, Route, Navigate } from 'react-router-dom';

import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';

import PropertyManagement  from './pages/PropertyManagement';
import ClientManagement from './pages/ClientManagement';
import AppointmentManagement from './pages/AppointmentManagement';
import FinanceManagement from './pages/FinanceManagement';
import MaintenanceRequests from './pages/MaintenanceRequests';
import SalesManagement from './pages/SalesManagement';
import StaffManagement from './pages/StaffManagement';


function App() {
  return (  
      <Routes> 
      
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />


        <Route path="/dashboard" element={<Dashboard />}>
          {/* <Route index element={<Navigate to="property" replace />} /> */}
          <Route path="property" element={<PropertyManagement />} />
          <Route path="client" element={<ClientManagement />} />
          <Route path="appointment" element={<AppointmentManagement />} />
          <Route path="sales" element={<SalesManagement />} />
          <Route path="maintenance" element={<MaintenanceRequests />} />
          <Route path="finance" element={<FinanceManagement />} />
          <Route path="staff" element={<StaffManagement />} />
        </Route>
      </Routes>
  );
}

export default App;

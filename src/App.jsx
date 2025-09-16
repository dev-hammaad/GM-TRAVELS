import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import Overview from './pages/Overview';
import Customers from './pages/Customers';
import AgentsManagement from './pages/AgentsManagement';
import Bookings from './pages/Bookings';
import Visas from './pages/Visas';
import Hotels from './pages/Hotels';
import Transport from './pages/Transport';
import Support from './pages/Support';
import './styles/index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="customers" element={<Customers />} />
          <Route path="agents" element={<AgentsManagement />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="visas" element={<Visas />} />
          <Route path="hotels" element={<Hotels />} />
          <Route path="transport" element={<Transport />} />
          <Route path="support" element={<Support />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PatientList from './pages/PatientList';
import AddPatient from './pages/AddPatient';
import PatientDetail from './pages/PatientDetail';

function App() {
  return (
    <BrowserRouter>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '20px' }}>
        <h2 style={{ borderBottom: '1px solid #ccc', paddingBottom: 8 }}>PatientDesk</h2>
        <Routes>
          <Route path="/" element={<PatientList />} />
          <Route path="/add-patient" element={<AddPatient />} />
          <Route path="/patients/:id" element={<PatientDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

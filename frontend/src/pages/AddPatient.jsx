import { useNavigate } from 'react-router-dom';
import PatientForm from '../components/PatientForm';

export default function AddPatient() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Register New Patient</h1>
      <PatientForm onSuccess={() => navigate('/')} />
    </div>
  );
}

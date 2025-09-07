import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Protected from './components/Protected.jsx';
import RoleGuard from './components/RoleGuard.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import PatientUpload from './pages/PatientUpload.jsx';
import MySubmissions from './pages/MySubmissions.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import AdminSubmissionView from './pages/AdminSubmissionView.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="container mx-auto px-4 py-6 flex-1">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route element={<Protected />}>
            <Route path="/patient/upload" element={<RoleGuard roles={['patient']}><PatientUpload /></RoleGuard>} />
            <Route path="/patient/submissions" element={<RoleGuard roles={['patient']}><MySubmissions /></RoleGuard>} />

            <Route path="/admin" element={<RoleGuard roles={['admin']}><AdminDashboard /></RoleGuard>} />
            <Route path="/admin/submissions/:id" element={<RoleGuard roles={['admin']}><AdminSubmissionView /></RoleGuard>} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

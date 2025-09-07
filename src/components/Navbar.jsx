import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="bg-white border-b">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-semibold">OralVis</Link>
        <nav className="flex items-center gap-4">
          {!user && (
            <>
              <Link className="text-sm hover:underline" to="/login">Login</Link>
              <Link className="text-sm hover:underline" to="/register">Register</Link>
            </>
          )}
          {!!user && user.role === 'patient' && (
            <>
              <Link className="text-sm hover:underline" to="/patient/upload">Upload</Link>
              <Link className="text-sm hover:underline" to="/patient/submissions">My Submissions</Link>
            </>
          )}
          {!!user && user.role === 'admin' && (
            <>
              <Link className="text-sm hover:underline" to="/admin">Admin Dashboard</Link>
            </>
          )}
          {!!user && (
            <button onClick={onLogout} className="text-sm text-red-600">Logout</button>
          )}
        </nav>
      </div>
    </header>
  );
}

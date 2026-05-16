import { useAuth } from '../context/AuthContext';
import { Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

const ProtectedRoute = ({ children }) => {
  const { user, loading, openModal } = useAuth();
  const location = useLocation();

  useEffect(() => {
    if (!loading && !user) {
      openModal('login');
    }
  }, [user, loading, openModal]);

  if (loading) return null; // or a loading skeleton

  if (!user) {
    // Redirect to home if they are not logged in and cancel modal
    // But since modal stays open, they'll see the background
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;

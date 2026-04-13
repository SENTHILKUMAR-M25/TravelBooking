// import { Navigate } from "react-router-dom";
// import { useAuth } from "./../../AuthContext";

// function ProtectedRoute({ children }) {
//   const { admin } = useAuth();

//   if (!admin) {
//     return <Navigate to="/admin/login" replace />;
//   }

//   return children;
// }

// export default ProtectedRoute;



import { Navigate } from "react-router-dom";
import { useAuth } from "./../../AuthContext";

function AdminProtectedRoute({ children }) {
  const { admin } = useAuth();

  if (!admin) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

export default AdminProtectedRoute;
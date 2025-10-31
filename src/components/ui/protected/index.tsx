import { useAuthContext, useUserAuth } from "@/context/useAuthContext";
import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import {useAuthState} from "react-firebase-hooks/auth"
import { getAuth } from "firebase/auth";
type Props = {};

const ProtectedRoute = (props: Props) => {
 const auth=getAuth();
 const [user,loading,error]=useAuthState(auth);
  const isAuthenticated = !!user;
  const location = useLocation();
  if(loading){
    return <div>...Loading</div>
  }
  if(error){
    return <div>Error:{error.message}</div>
  }
  // Replace with actual authentication logic
  return isAuthenticated ? (
    <Outlet />
  ) : (
    <Navigate to="/login" state={{ from: location }} />
  );
};
export default ProtectedRoute;
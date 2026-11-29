import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import {Toaster} from "react-hot-toast";
import { Loader } from "lucide-react";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import { useAuthStore } from "./store/useAuthStore";




function App() {
  const { authUser, checkAuth, isCheckingAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if(isCheckingAuth && !authUser){
    return (
      <div className= "flex items-center justify-center h-screen bg-gray-900">
        <Loader className= "size-10 animate-spin text-pink-400" />
      </div>
    );
  }

  return (
    <div className = "min-h-screen bg-gray-900">
      <Routes>
        <Route path = "/" element = {authUser ? <HomePage/> : <Navigate to="/login" />} />
        <Route path = "/signup" element = {!authUser ? <SignupPage /> : <Navigate to="/" />} />
        <Route path = "/login" element = {!authUser ? <LoginPage /> : <Navigate to="/" />} />
      </Routes>
      <Toaster />
    </div>
  );
}

export default App
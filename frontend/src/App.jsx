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
      <div className= "flex h-dvh items-center justify-center bg-[#fcd77f]">
        <Loader className= "size-10 animate-spin text-[#c4664f]" />
      </div>
    );
  }

  return (
    <div className = "min-h-dvh bg-[#fcd77f]">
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
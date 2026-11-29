import {useState} from "react";
import {Link} from "react-router-dom";
import toast from "react-hot-toast";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import {useAuthStore} from "../store/useAuthStore";

const SignupPage =() => {
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
    });

    const { signup, isSigningUp } = useAuthStore();

    const validateForm = ()=> {
        if(!formData.fullName.trim()) return toast.error("Full name is required");
        if(!formData.email.trim()) return toast.error("Email is required");
        if(!/\S+@\S+\.\S+/.test(formData.email))
            return toast.error("Invalid email format");
        if(!formData.password) return toast.error("Password is required");
        if(formData.password.length<6)
            return toast.error("Password must be at least 6 characters");
        return true;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if(validateForm() === true) signup(formData);
    };

    return (
        <div className = "min-h-screen flex items-center justify-center p-4 bg-[#fcd77f] ">
            <div className= "w-full max-w-md bg-[#fffaeb] rounded-2xl p-8 shadow-xl">
                <div className="text-center mb-8">
                    <h1 className= "text-3xl font-bold text-[#3a2a1e]">Vartalaap</h1>
                    <p className= "text-[#c4664f] mt-1">Har baat, dil se.</p>
                </div>

                <form onSubmit= {handleSubmit} className= "space-y-4">
                    <div>
                        <label className= "block text-sm text-[#3a2a1e] mb-1">Full Name</label>
                        <input 
                        type= "text"
                        className = "w-full px-4 py-2 rounded-lg border-[1.5px] border-[#1f1610] bg-[#fffdf6] text-[#3a2a1e] outline-none focus:ring-2 focus:ring-[#eaa96c]"
                        placeholder= "Your name"
                        value= {formData.fullName}
                        onChange={(e) => 
                            setFormData({...formData, fullName: e.target.value})
                        }
                        />
                    </div>

                    <div>
                        <label className= "block text-sm text-[#3a2a1e] mb-1">Email</label>
                        <input
                        type = "email"
                        className= "w-full px-4 py-2 rounded-lg border-[1.5px] border-[#1f1610] bg-[#fffdf6] text-[#3a2a1e] outline-none focus:ring-2 focus:ring-[#eaa96c]"
                        placeholder= "you@example.com"
                        value={formData.email}
                        onChange={(e) => 
                            setFormData({ ...formData, email: e.target.value })
                        }
                        />
                    </div>

                    <div>
                        <label className= "block text-sm text-[#3a2a1e] mb-1">Password</label>
                        <div className = "relative">
                            <input
                            type= {showPassword ? "text" : "password"}
                            className="w-full px-4 py-2 rounded-lg border-[1.5px] border-[#1f1610] bg-[#fffdf6] text-[#3a2a1e] outline-none focus:ring-2 focus:ring-[#eaa96c]"
                            placeholder="At least 6 characters"
                            value={formData.password}
                            onChange={(e) => 
                                setFormData({ ...formData, password: e.target.value })
                            }
                            />
                            <button 
                            type="button"
                            className="absolute inset-y-0 right-3 text-[#7a5c44]"
                            onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <button
                    type= "submit"
                    disabled={isSigningUp}
                    className= "w-full py-2 rounded-lg bg-[#eaa96c] hover:bg-[#e09a55] text-[#2a1c12] font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                        {isSigningUp ? (
                            <>
                            <Loader2 className= "size-5 animate-spin" /> 
                            Creating account...
                            </>
                        ) : (
                         "Create Account"
                        )}
                    </button>
                </form>

                <p className= "text-center text-[#8a6b52] mt-6">
                    Already have an account?{" "}
                    <Link to="/login" className="text-[#c4664f] hover:underline">
                    Login
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default SignupPage;
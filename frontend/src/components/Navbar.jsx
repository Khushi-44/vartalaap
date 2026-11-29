import { MessageCircle, LogOut } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";

const Navbar = () =>{
    const {logout, authUser} = useAuthStore();

    return(
        <header className= "flex h-14 items-center justify-between border-b border-[#f1e2b8] px-4">
            <div className= "flex items-center gap-2">
                <div className= "flex size-8 items-center justify-center rounded-full bg-[#3a2a1e] text-[#fcd77f]">
                    <MessageCircle size={18} />
                </div>
                <h1 className= "text-lg font-semibold text-[#3a2a1e]">Vartalaap</h1>
            </div>

            {authUser && (
                <button
                onClick={logout}
                className="flex items-center gap-1 text-sm text-[#8a6b52] hover:text-[#3a2a1e]"
                >
                    <LogOut size={16} />
                    Logout
                </button>
            )}
        </header>
    );
};

export default Navbar;
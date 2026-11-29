import {useEffect} from "react";
import {Loader2} from "lucide-react";
import {useChatStore} from "../store/useChatStore";

const Sidebar  = ()=> {
    const { users, getUsers, selectedUser, setSelectedUser, isUsersLoading } = useChatStore();

    useEffect(() => {
        getUsers();
    }, [getUsers]);

    if(isUsersLoading){
        return(
            <aside className="flex w-20 items-center justify-center border-r border-[#f1e2b8] bg-[#fff6dc] lg:w-64">
                <Loader2 className="size-6 animate-spin text-[#c4664f]" />
            </aside>
        );
    }

    return(
        <aside className="flex w-20 flex-col border-r border-[#f1e2b8] bg-[#fff6dc] lg:w-64">
            <div className="border-b border-[#f1e2b8] p-4">
                <p className="hidden font-semibold text-[#3a2a1e] lg:block">Contacts</p>
            </div>

            <div className="flex-1 overflow-y-auto p-2">
                {users.map((user) => (
                    <button 
                    key = {user._id}
                    onClick= {() => setSelectedUser(user)}
                    className={`flex w-full items-center gap-3 rounded-xl p-2 text-left hover:bg-[#fcd77f]/60 ${selectedUser?._id === user._id ? "bg-[#fcd77f]" : "" }`}
                    >
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#eaa96c] font-semibold text-[#2a1c12]">
                            {user.fullName.charAt(0).toUpperCase()}
                        </div>
                        <span className="hidden truncate text-[#3a2a1e] lg:block">
                            {user.fullName}
                        </span>
                    </button>
                ))}
            </div>
        </aside>
    );
};

export default Sidebar;
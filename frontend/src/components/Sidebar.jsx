import {useEffect, useState} from "react";
import {Loader2} from "lucide-react";
import {useChatStore} from "../store/useChatStore";
import {useAuthStore} from "../store/useAuthStore"

const Sidebar  = ()=> {
    const { users, getUsers, selectedUser, setSelectedUser, isUsersLoading } = useChatStore();
    const {onlineUsers} = useAuthStore();
    const [search, setSearch] = useState("");

    useEffect(() => {
        getUsers();
    }, [getUsers]);

    const filteredUsers = users.filter((user) => 
    user.fullName.toLowerCase().includes(search.toLowerCase()));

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
                <input
                type="text"
                placeholder="Search users"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="mt-3 hidden w-full rounded-lg border-[1.5px] border-[#1f1610] bg-[#fffdf6] px-3 py-1.5 text-sm text-[#3a2a1e] outline-none focus:ring-2 focus:ring-[#eaa96c] lg:block"
                />
            </div>

            <div className="flex-1 overflow-y-auto p-2">
                {filteredUsers.map((user) => (
                    <button 
                    key = {user._id}
                    onClick= {() => setSelectedUser(user)}
                    className={`flex w-full items-center gap-3 rounded-xl p-2 text-left hover:bg-[#fcd77f]/60 ${selectedUser?._id === user._id ? "bg-[#fcd77f]" : "" }`}
                    >
                        <div className="relative shrink-0">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#eaa96c] font-semibold text-[#2a1c12]">
                            {user.fullName.charAt(0).toUpperCase()}
                        </div>
                        {onlineUsers.includes(user._id) && (
                        <span className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-[#fff6dc] bg-green-500" />
                            )}
                            </div>

                            <div className="hidden min-w-0 lg:block">
                                <p className="truncate text-[#3a2a1e]">{user.fullName}</p>
                                <p className="text-xs text-[#8a6b52]">
                                    {onlineUsers.includes(user._id) ? "Online" : "Offline"}
                                </p>
                            </div>
                            
                    
                    </button>
                ))}
                {filteredUsers.length===0 && (
                    <p className="hidden p-2 text-sm text-[#8a6b52] lg:block">No users found</p>
                )}
            </div>
        </aside>
    );
};

export default Sidebar;
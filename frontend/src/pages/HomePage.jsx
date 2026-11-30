import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import {useChatStore} from "../store/useChatStore";
import ChatContainer from "../components/ChatContainer";
import {useEffect} from "react";

const HomePage = () => {
  const {selectedUser, setSelectedUser} = useChatStore();

  useEffect(() => {
    return () => setSelectedUser(null);
  }, [setSelectedUser]);


  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#fcd77f] p-2 sm:p-4">
      <div className= "flex h-[calc(100dvh-2rem)] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-[#fffaeb] shadow-xl">
        <Navbar />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          {selectedUser ? (
            <ChatContainer />
          ) : (
            <div className="hidden flex-1 items-center justify-center text-[#8a6b52] lg:flex">
              Select a chat to start talking
              </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default HomePage;
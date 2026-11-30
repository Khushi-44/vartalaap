import { useEffect, useRef } from "react";
import {Loader2, X, Trash2} from "lucide-react";
import {useChatStore} from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import MessageInput from "./MessageInput";

const ChatContainer = () =>{
    const {
        messages,
        getMessages,
        isMessagesLoading,
        selectedUser,
        setSelectedUser,
        subscribeToMessages,
        unsubscribeFromMessages,
        isTyping,
        deleteMessage,
    } = useChatStore();
    const {authUser, onlineUsers} = useAuthStore();
    const messageEndRef = useRef(null);

    useEffect(() => {
        getMessages(selectedUser._id);
        subscribeToMessages();

        return() => unsubscribeFromMessages();
    }, [selectedUser._id, getMessages, subscribeToMessages, unsubscribeFromMessages]);

    useEffect(() =>{
        messageEndRef.current?.scrollIntoView();
    }, [messages]);

    const formatTime = (date) =>
        new Date(date).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });

        return(
            <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-center justify-between border-b border-[#f1e2b8] px-4 py-3">
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-full bg-[#eaa96c] font-semibold text-[#2a1c12]">
                            {selectedUser.fullName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                        <p className="font-semibold text-[#3a2a1e]">{selectedUser.fullName}</p>
                        <p className="text-xs text-[#8a6b52]">
                            {isTyping
                            ? "typing..."
                            : onlineUsers.includes(selectedUser._id) 
                            ? "Online" 
                            : "Offline"}
                        </p>
                        </div>
                    </div>
                    <button
                    onClick={() => setSelectedUser(null)}
                    className="text-[#8a6b52] hover:text-[#3a2a1e]"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="flex-1 space-y-3 overflow-y-auto p-4">
                    {isMessagesLoading ? (
                        <div className="flex h-full items-center justify-center">
                            <Loader2 className="size-6 animate-spin text-[#c4664f]" />
                </div>
                    ) : messages.length === 0 ? (
                        <p className="pt-10 text-center text-[#8a6b52]">
                            No messages yet. Say hello!
                        </p>
                    ) : (
                        messages.map((message) => {
                            const isMine = message.senderId === authUser._id;
                            return (
                                <div
                                key={message._id}
                                className={`group flex items-center ${isMine ? "justify-end" : "justify-start"}`}
                                >
                                    {isMine && (
                                        <button
                                        onClick = {() => deleteMessage(message._id)}
                                        className="text-[#8a6b52] hover:text-[#c4664f] lg:opacity-0 lg:group-hover:opacity-100"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    )}
                                    <div
                                    className={`max-w-[75%] rounded-2xl px-4 py-2 ${
                                        isMine
                                        ? "rounded-br-sm bg-[#eaa96c] text-[#2a1c12]"
                                        : "rounded-bl-sm border border-[#f1e2b8] bg-white text-[#3a2a1e]"
                                    }`}
                                    >
                                        <p className ="break-words">{message.text}</p>
                                        <p className="mt-1 text-xs opacity-60">
                                            {formatTime(message.createdAt)}
                                        </p>
                                     </div>
                                    </div>
                            );
                        })
                    )}
                    <div ref={messageEndRef} />
                </div>
                <MessageInput />
            </div>
        );
};

export default ChatContainer;
import { create } from "zustand";
import {toast} from "react-hot-toast";
import { axiosInstance } from "../lib/axios";
import {useAuthStore} from "./useAuthStore";

let typingTimeout;

export const useChatStore = create((set, get) => ({
    messages: [],
    users: [],
    selectedUser: null,
    isTyping: false,
    isUsersLoading: false,
    isMessagesLoading: false,

    getUsers: async () => {
        set({ isUsersLoading: true });
        try {
            const res = await axiosInstance.get("/messages/users");
            set({users: res.data});
        }
        catch(error){
            toast.error(error.response?.data?.message || error.message);
        }
        finally{
            set({ isUsersLoading: false});
        }
    },

    getMessages : async(userId) => {
        set({ isMessagesLoading: true });
        try{
            const res = await axiosInstance.get(`/messages/${userId}`);
            set({ messages: res.data});
        }
        catch(error){
            toast.error(error.response?.data?.message || error.message);
        }
        finally{
            set({ isMessagesLoading: false});
        }
    },

    sendMessage : async(messageData) =>{
        const {selectedUser, messages} = get();
        try{
            const res= await axiosInstance.post(`/messages/send/${selectedUser._id}`, messageData);
            set({ messages: [...messages, res.data]});
        }
        catch(error){
            toast.error(error.response?.data?.message || error.message);
        }
    },

    deleteMessage: async (messageId) => {
        try{
            await axiosInstance.delete(`/messages/${messageId}`);
            set({ messages: get().messages.filter((m) => m._id !== messageId) });
        }
        catch(error){
            toast.error(error.response?.data?.message || error.message);
        }
    },

    subscribeToMessages: () => {
        const {selectedUser} = get();
        const socket = useAuthStore.getState().socket;
        if(!selectedUser || !socket) return;

        socket.on("newMessage", (newMessage) => {
            const isFromSelectedUser = newMessage.senderId === selectedUser._id;
            if(!isFromSelectedUser) return;

            set({messages: [...get().messages, newMessage], isTyping: false});
        });

        socket.on("typing", ({senderId}) => {
            if(senderId !== selectedUser._id) return;

            set({ isTyping: true});
            clearTimeout(typingTimeout);
            typingTimeout = setTimeout(() => set({ isTyping: false}), 2000);
        });

        socket.on("messageDeleted", (messageId) => {
            set({ messages: get().messages.filter((m) => m._id !== messageId) });
        });
    },

    unsubscribeFromMessages: () => {
        const socket = useAuthStore.getState().socket;
        if(socket){
          socket.off("newMessage");
          socket.off("typing");
          socket.off("messageDeleted");
    }
    clearTimeout(typingTimeout);
    set({ isTyping: false});
},

    setSelectedUser: (selectedUser) => set({selectedUser}),
}));
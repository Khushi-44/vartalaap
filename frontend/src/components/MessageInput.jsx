import {useState} from "react";
import {Send} from "lucide-react";
import {useChatStore} from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";


const MessageInput = () => {
    const [text, setText] = useState("");
    const {sendMessage, selectedUser} = useChatStore();
    const {socket} = useAuthStore();

    const handleChange = (e) => {
        setText(e.target.value);
        socket?.emit("typing", {receiverId: selectedUser._id});
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if(!text.trim()) return;

        await sendMessage({ text: text.trim() });
        setText("");
    };

    return(
        <form
        onSubmit = {handleSendMessage}
        className = "flex items-center gap-2 border-t border-[#f1e2b8] p-3"
        >
            <input 
            type="text"
            className="flex-1 rounded-lg border-[1.5px] border-[#1f1610] bg-[#fffdf6] px-4 py-2 text-[#3a2a1e] outline-none focus:ring-2 focus:ring-[#eaa96c]"
            placeholder="Type a message..."
            value={text}
            onChange={handleChange}
            />
            <button
            type="submit"
            disabled = {!text.trim()}
            className="flex size-10 items-center justify-center rounded-lg bg-[#eaa96c] text-[#2a1c12] hover:bg-[#e09a55] disabled:opacity-50"
            >
                <Send size={18} />
            </button>
        </form>
    );
};

export default MessageInput;
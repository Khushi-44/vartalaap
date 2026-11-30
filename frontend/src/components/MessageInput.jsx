import {useEffect, useRef, useState} from "react";
import {Send, Smile} from "lucide-react";
import EmojiPicker from "emoji-picker-react";
import {useChatStore} from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";


const MessageInput = () => {
    const [text, setText] = useState("");
    const [showEmoji, setShowEmoji] = useState(false);
    const {sendMessage, selectedUser} = useChatStore();
    const {socket} = useAuthStore();
    const emojiRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if(emojiRef.current && !emojiRef.current.contains(e.target)) {
                setShowEmoji(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return() => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleChange = (e) => {
        setText(e.target.value);
        socket?.emit("typing", {receiverId: selectedUser._id});
    };

    const handleEmojiClick = (emojiData) => {
        setText((prev) => prev + emojiData.emoji);
        setShowEmoji(false);
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if(!text.trim()) return;

        await sendMessage({ text: text.trim() });
        setText("");
        setShowEmoji(false);
    };

    return(
        <form
        onSubmit = {handleSendMessage}
        className = "relative flex items-center gap-2 border-t border-[#f1e2b8] p-3"
        >
        <div ref={emojiRef} className="relative">
            {showEmoji && (
                <div className="absolute bottom-12 left-0 z-10">
                    <EmojiPicker onEmojiClick = {handleEmojiClick} width={300} height={300} />
                </div>
            )}

            <button
            type="button"
            onClick={() => setShowEmoji(!showEmoji)}
            className="flex size-10 items-center justify-center rounded-lg text-[#8a6b52] hover:bg-[#fcd77f]/60"
            >
                <Smile size={22} />
            </button>
            </div>
            
            <input 
            type="text"
            className="min-w-0 flex-1 rounded-lg border-[1.5px] border-[#1f1610] bg-[#fffdf6] px-4 py-2 text-[#3a2a1e] outline-none focus:ring-2 focus:ring-[#eaa96c]"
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
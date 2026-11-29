import User from "../models/user.model.js";
import Message from "../models/message.model.js";
import { getReceiverSocketId, io } from "../config/socket.js";

export const getUsersForSidebar = async (req, res)=> {
    try {
        const loggedInUserId = req.user._id;

        const filteredUsers = await User.find({
            _id: {$ne: loggedInUserId },
        }).select("-password");

        res.status(200).json(filteredUsers);
    }
    catch(error){
        console.log("Error in getUsersForSidebar:", error);
        res.status(500).json({ message: "Internal server error"});
    }
};

export const getMessages = async (req, res) => {
    try{
        const { id: userToChatId } = req.params;
        const myId = req.user._id;

        const messages = await Message.find({
            $or: [
                { senderId: myId, receiverId: userToChatId },
                { senderId: userToChatId, receiverId: myId },
            ],
        }).sort({ createdAt: 1 });

        res.status(200).json(messages);
    }
    catch(error){
        console.log("Error in getMessages:", error);
        res.status(500).json({ message: "Internal server error"});
    }
};

export const sendMessage = async (req,res) => {
    try{
        const { text, image } = req.body;
        const { id: receiverId } = req.params;
        const senderId = req.user._id;

        if(!text && !image) {
            return res.status(400).json({ message: "Message cannot be empty"});
        }

        const newMessage = new Message({
            senderId,
            receiverId,
            text,
            image,
        });

        await newMessage.save();

        const receiverSocketId = getReceiverSocketId(receiverId);
        if(receiverSocketId) {
            io.to(receiverSocketId).emit("newMessage", newMessage);
        }

        res.status(201).json(newMessage);
    }
    catch(error) {
        console.log("Error in sendMessage:", error);
        res.status(500).json({ message: "Internal server error"});
    }
};

export const deleteMessage = async (req, res) => {
    try{
        const{id:messageId} = req.params;
        
        const message = await Message.findById(messageId);
        if(!message) {
            return res.status(404).json({ message: "Message not found"});
        }

        if(message.senderId.toString() !== req.user._id.toString()) {
            return res
            .status(403)
            .json({message: "You can only delete your own messages"});
        }

        await Message.findByIdAndDelete(messageId);

        const receiverSocketId = getReceiverSocketId(message.receiverId.toString());
        if(receiverSocketId){
            io.to(receiverSocketId).emit("messageDeleted",messageId);
        }
        res.status(200).json({messageId});
    }
    catch(error){
        console.log("Error in deleteMessage:", error);
        res.status(500).json({message:"Internal server error"});
    }
};
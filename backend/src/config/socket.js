import { Server } from "socket.io";
import http from "http";
import express from "express";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: ["http://localhost:5173"],
        credentials: true,
    },
});

const userSocketMap = {};

export function getReceiverSocketId(userId){
    const sockets = userSocketMap[userId];
    return sockets && sockets.size>0 ? [...sockets] : undefined;
}

io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);

    const userId = socket.handshake.query.userId;
    if(userId){
        if(!userSocketMap[userId]) userSocketMap[userId] = new Set();
        userSocketMap[userId].add(socket.id);
    }

    io.emit("getOnlineUsers", Object.keys(userSocketMap));

    socket.on("typing", ({ receiverId }) => {
        const receiverSocketId = getReceiverSocketId(receiverId);
        if(receiverSocketId) {
            io.to(receiverSocketId).emit("typing", { senderId: userId});
        }
    });

    socket.on("disconnect", ()=>{
        console.log("A user disconnected:", socket.id);

        if(userId && userSocketMap[userId]) {
            userSocketMap[userId].delete(socket.id);
            if(userSocketMap[userId].size===0){
              delete userSocketMap[userId];
            }
        }


        io.emit("getOnlineUsers", Object.keys(userSocketMap));
    });
});

export { io, app, server};


const express = require("express");
const app = express();

const http = require("http");
const { Server } = require("socket.io");

const server = http.createServer(app);
const io = new Server(server);

// Serve static files
app.use(express.static("public"));

// Socket.IO connection
io.on("connection", (socket) => {

    console.log("A user connected:", socket.id);

    socket.on("chatMessage", (message) => {

        console.log("User message:", message);

        io.emit("chatMessage", message);

    });

    socket.on("disconnect", () => {

        console.log("A user disconnected:", socket.id);

    });

});

// Export server for Vercel
module.exports = server;

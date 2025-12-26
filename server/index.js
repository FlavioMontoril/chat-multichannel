import { Server } from "socket.io";
import {randomUUID} from "crypto"
import dotenv from "dotenv"
import express from "express"
import http from "http"

dotenv.config()

const app = express()
const server = http.createServer(app);
const PORT = process.env.PORT;

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

import { Chat as ChatModel } from "./model/chat.js";

const chat = new ChatModel();

io.on("connection", (socket) => {
  socket.on("user:login", (userName) => {
    console.log(`${userName} logged in`);

    socket.emit("channels:get", chat.getChannels());
  });

  socket.on("channel:create", (name) => {
    chat.createChannel(name);

    io.emit("channels:get", chat.getChannels());
  });

  socket.on("channel:join", (channelId) => {
    socket.join(channelId);

    io.to(channelId).emit("channel:get", chat.getChannel(channelId));
  });
  socket.on("message:create", ({ channelId, userName, message }) => {
    const newMessage = {
      id: randomUUID(), // id único
      userName,
      message,
      createdAt: new Date().toISOString(),
    };

    // Adiciona mensagem no canal
    const channel = chat.getChannel(channelId);
    if (!channel) return;
    channel.messages.push(newMessage);

    // Envia apenas a nova mensagem para todos que estão no canal
    io.to(channelId).emit("message:new", newMessage);
  });
});

server.listen(PORT);
console.log(`Server started on port ${PORT}`);

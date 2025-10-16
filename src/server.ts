import { Server as HttpServer } from "http";
import { Server, Socket } from "socket.io";
import express from "express";

let io: Server;

export function initSocket(server: HttpServer) {
  io = new Server(server, {
    cors: { origin: "*" }
  });

  io.on("connection", (socket: Socket) => {
    console.log("socket connected", socket.id);
    socket.on("join", (room) => socket.join(room));
    socket.on("message:create", (data) => {
      io.to(data.conversation).emit("message:new", data);
    });
    socket.on("disconnect", () => console.log("socket disconnect", socket.id));
  });
}

export function getIO() {
  if (!io) throw new Error("Socket.io not initialized");
  return io;
}

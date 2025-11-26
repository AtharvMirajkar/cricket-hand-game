const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Rooms object to store game states
const rooms = {};

function generateRoomCode() {
  return Math.random().toString(36).substring(2, 7).toUpperCase();
}

io.on("connection", (socket) => {
  console.log("New connection: ", socket.id);

  // Create a new room
  socket.on("createRoom", () => {
    const code = generateRoomCode();
    rooms[code] = {
      code: code,
      players: [socket.id],
      roles: {},
      scores: {},
      currentInnings: null,
      target: null,
      selectedNumbers: {},
      status: "waiting"
    };
    socket.join(code);
    io.to(code).emit("joinedRoom", rooms[code]);
    console.log("Room created:", code);
  });

  // Join an existing room
  socket.on("joinRoom", (code) => {
    const room = rooms[code];
    if (!room) {
      socket.emit("error", "Room not found");
      return;
    }
    if (room.players.length >= 2) {
      socket.emit("error", "Room full");
      return;
    }
    room.players.push(socket.id);
    socket.join(code);
    if (room.players.length === 2) {
      room.status = "choosing";
      io.to(room.players[0]).emit("chooseRolePrompt");
    }
    io.to(code).emit("joinedRoom", room);
    console.log("Player joined room:", code);
  });

  // Host chooses role
  socket.on("chooseRole", ({ code, role }) => {
    const room = rooms[code];
    if (!room || room.status !== "choosing" || socket.id !== room.players[0]) return;
    const other = room.players.find(id => id !== socket.id);
    room.roles[socket.id] = role;
    room.roles[other] = role === "bat" ? "ball" : "bat";
    room.scores[socket.id] = 0;
    room.scores[other] = 0;
    room.currentInnings = 1;
    room.target = null;
    room.status = "playing";
    io.to(code).emit("startGame", room);
    console.log("Game started in room:", code);
  });

  // Player makes a move
  socket.on("playNumber", ({ code, number }) => {
    const room = rooms[code];
    if (!room || room.status !== "playing" || !room.players.includes(socket.id) || room.selectedNumbers[socket.id]) return;
    room.selectedNumbers[socket.id] = number;
    if (Object.keys(room.selectedNumbers).length === 2) {
      const batId = Object.keys(room.roles).find(id => room.roles[id] === "bat");
      const ballId = Object.keys(room.roles).find(id => room.roles[id] === "ball");
      const batNum = room.selectedNumbers[batId];
      const ballNum = room.selectedNumbers[ballId];
      if (batNum === ballNum) {
        // Batsman out, no runs added
        room.selectedNumbers = {};
        if (room.currentInnings === 1) {
          room.target = room.scores[batId];
          // Switch roles
          const temp = room.roles[batId];
          room.roles[batId] = room.roles[ballId];
          room.roles[ballId] = temp;
          room.currentInnings = 2;
          io.to(code).emit("inningsSwitch", room);
        } else {
          // Game ends, determine winner
          let winnerId = room.scores[batId] > room.target ? batId : ballId;
          room.status = "ended";
          io.to(code).emit("gameEnd", { room, winner: winnerId });
        }
      } else {
        // Add runs to batsman
        room.scores[batId] += batNum;
        room.selectedNumbers = {};
        if (room.currentInnings === 2 && room.scores[batId] > room.target) {
          room.status = "ended";
          io.to(code).emit("gameEnd", { room, winner: batId });
        } else {
          io.to(code).emit("updateGame", room);
        }
      }
    }
  });

  socket.on("disconnecting", () => {
    console.log("Disconnected: ", socket.id);
    // Remove player from any room
    for (const code in rooms) {
      const room = rooms[code];
      if (room.players.includes(socket.id)) {
        io.to(code).emit("playerLeft");
        delete rooms[code];
      }
    }
  });
});

server.listen(3001, () => {
  console.log("Socket.IO server running on port 3001");
});
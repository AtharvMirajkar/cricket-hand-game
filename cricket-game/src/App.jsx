import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import Lobby from "./components/Lobby";
import RoleSelection from "./components/RoleSelection";
import GameBoard from "./components/GameBoard";

const socket = io("http://localhost:3001");

function App() {
  const [roomCode, setRoomCode] = useState("");
  const [game, setGame] = useState(null);
  const [isChoosing, setIsChoosing] = useState(false);
  const [winner, setWinner] = useState(null);

  useEffect(() => {
    socket.on("joinedRoom", (room) => {
      setGame(room);
      setRoomCode(room.code);
    });

    socket.on("chooseRolePrompt", () => setIsChoosing(true));
    socket.on("startGame", (room) => {
      setGame(room);
      setIsChoosing(false);
      setWinner(null);
    });
    socket.on("updateGame", setGame);
    socket.on("inningsSwitch", (room) => {
      setGame(room);
      alert(`Innings Over! Target: ${room.target + 1}`);
    });
    socket.on("gameEnd", ({ room, winner: winnerId }) => {
      setGame(room);
      setWinner(winnerId);
    });
    socket.on("playerLeft", () => {
      alert("Opponent disconnected!");
      setGame(null);
      setRoomCode("");
      setIsChoosing(false);
      setWinner(null);
    });
    socket.on("error", (msg) => alert(msg));

    return () => socket.off();
  }, []);

  const createRoom = () => socket.emit("createRoom");
  const joinRoom = (code) => socket.emit("joinRoom", code);
  const chooseRole = (role) =>
    socket.emit("chooseRole", { code: roomCode, role });
  const playNumber = (num) =>
    socket.emit("playNumber", { code: roomCode, number: num });

  if (!roomCode) {
    return <Lobby onCreate={createRoom} onJoin={joinRoom} />;
  }

  if (isChoosing) {
    return <RoleSelection onChoose={chooseRole} />;
  }

  return (
    <GameBoard
      game={game}
      socketId={socket.id}
      onPlay={playNumber}
      winner={winner}
    />
  );
}

export default App;

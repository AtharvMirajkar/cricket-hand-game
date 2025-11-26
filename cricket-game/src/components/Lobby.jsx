import { useState } from "react";

export default function Lobby({ onCreate, onJoin }) {
  const [code, setCode] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 to-indigo-800">
      <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full">
        <h1 className="text-5xl font-bold text-center mb-8 text-indigo-700">
          Hand Cricket
        </h1>

        <button
          onClick={onCreate}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-5 rounded-xl text-xl hover:scale-105 transition transform mb-6"
        >
          Create Room
        </button>

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-gray-500">OR</span>
          </div>
        </div>

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Enter Room Code"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            className="flex-1 px-6 py-4 border-2 border-gray-300 rounded-xl text-center text-2xl font-mono tracking-widest uppercase"
            maxLength={5}
          />
          <button
            onClick={() => onJoin(code)}
            className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition"
          >
            Join
          </button>
        </div>
      </div>
    </div>
  );
}

import NumberPad from "./NumberPad";
import ResultModal from "./ResultModal";

export default function GameBoard({ game, socketId, onPlay, winner }) {
  if (!game) return null;

  const myRole = game.roles[socketId];
  const isBatting = myRole === "bat";
  const target = game.target !== null ? game.target + 1 : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-2">Room: {game.code}</h1>
          <p className="text-xl opacity-90">
            {game.currentInnings === 1
              ? "First Innings"
              : "Second Innings - Chasing"}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Score Board */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
            <h2 className="text-3xl font-bold mb-6">Score Board</h2>
            <div className="space-y-6 text-xl">
              <div
                className={`p-4 rounded-xl ${
                  isBatting ? "bg-green-600/30" : "bg-white/10"
                }`}
              >
                <p>You ({myRole})</p>
                <p className="text-5xl font-bold">{game.scores[socketId]}</p>
              </div>
              <div
                className={`p-4 rounded-xl ${
                  !isBatting ? "bg-red-600/30" : "bg-white/10"
                }`}
              >
                <p>Opponent ({myRole === "bat" ? "ball" : "bat"})</p>
                <p className="text-5xl font-bold">
                  {game.scores[game.players.find((id) => id !== socketId)]}
                </p>
              </div>
              {target && (
                <div className="text-center text-3xl font-bold text-yellow-300 mt-6">
                  Target: {target}
                </div>
              )}
            </div>
          </div>

          {/* Game Area */}
          <div className="flex flex-col items-center justify-center">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 border border-white/20">
              <h3 className="text-3xl font-bold mb-4">
                You are{" "}
                <span className="text-yellow-300">
                  {myRole === "bat" ? "Batting" : "Bowling"}
                </span>
              </h3>
              {game.status === "playing" ? (
                <NumberPad onSelect={onPlay} disabled={false} />
              ) : (
                <p className="text-2xl">Waiting for move...</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {winner && (
        <ResultModal
          winner={winner === socketId}
          score={game.scores[socketId]}
        />
      )}
    </div>
  );
}

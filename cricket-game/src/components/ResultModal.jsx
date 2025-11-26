export default function ResultModal({ winner, score }) {
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
      <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-16 rounded-3xl text-center animate-bounce">
        <h1 className="text-7xl font-bold mb-6">
          {winner ? "YOU WIN!" : "YOU LOSE!"}
        </h1>
        <p className="text-4xl">Final Score: {score}</p>
        <p className="text-2xl mt-6">Game Over</p>
      </div>
    </div>
  );
}

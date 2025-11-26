export default function RoleSelection({ onChoose }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 to-pink-800">
      <div className="bg-white rounded-3xl shadow-2xl p-16 text-center">
        <h2 className="text-4xl font-bold mb-10 text-purple-800">
          Choose Your Role
        </h2>
        <div className="flex gap-10 justify-center">
          <button
            onClick={() => onChoose("bat")}
            className="bg-gradient-to-br from-orange-500 to-red-600 text-white px-12 py-8 rounded-2xl text-2xl font-bold hover:scale-110 transition transform shadow-lg"
          >
            Bat First
          </button>
          <button
            onClick={() => onChoose("ball")}
            className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white px-12 py-8 rounded-2xl text-2xl font-bold hover:scale-110 transition transform shadow-lg"
          >
            Bowl First
          </button>
        </div>
      </div>
    </div>
  );
}

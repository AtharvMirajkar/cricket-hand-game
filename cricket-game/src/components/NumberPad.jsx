export default function NumberPad({ onSelect, disabled }) {
  return (
    <div className="grid grid-cols-3 gap-6 mt-8">
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <button
          key={n}
          onClick={() => onSelect(n)}
          disabled={disabled}
          className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 text-black text-4xl font-bold rounded-full hover:scale-110 transition transform shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {n}
        </button>
      ))}
    </div>
  );
}

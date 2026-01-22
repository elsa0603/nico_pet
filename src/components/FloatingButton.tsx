interface FloatingButtonProps {
  onClick: () => void;
}

export default function FloatingButton({ onClick }: FloatingButtonProps) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-50 bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-bounce hover:animate-none flex items-center gap-2"
      aria-label="線上預約"
    >
      <span className="text-lg md:text-xl">📅</span>
      <span className="hidden sm:inline">線上預約</span>
    </button>
  );
}

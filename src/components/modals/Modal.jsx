function Modal({ title, onClose, children, width = "w-[360px]" }) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 bg-black/50 z-[999] flex items-center justify-center"
      style={{ top: "74px" }}
      onClick={onClose}
    >
      <div
        className={`bg-white rounded-xl p-6 relative ${width}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 cursor-pointer text-gray-400 hover:text-black"
        >
          ✕
        </button>

        {title && <h2 className="text-lg font-medium mb-4">{title}</h2>}
        {children}
      </div>
    </div>
  );
}

export default Modal;

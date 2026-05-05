function EditActions({ onEdit, onDelete }) {
  return (
  <div className="flex gap-1 p-1">
  <button
    onClick={(e) => {
      e.stopPropagation();
      onEdit();
    }}
    className="w-5 h-5 rounded-full bg-white cursor-pointer border border-black/20
    flex items-center justify-center text-sm hover:bg-black/10 transition-all duration-200"
  >
    ✏️  
  </button>

  <button
    onClick={(e) => {
      e.stopPropagation();
      onDelete();
    }}
    className="w-5 h-5 rounded-full bg-white border border-black/20 cursor-pointer
    flex items-center justify-center text-sm hover:bg-red-200 transition-all duration-200"
  >
    🗑
  </button>
</div>

  );
}

export default EditActions;

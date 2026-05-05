import { useState } from "react";

const RU_ONLY_REGEX = /^[А-Яа-яЁё\s]*$/;

function AddSubcategoryModal({
  categoryName,
  onClose,
  onAdd,
  error,
}) {
  const [name, setName] = useState("");
  const [localError, setLocalError] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setName(value);

    if (!value) {
      setLocalError("");
      return;
    }

    if (!RU_ONLY_REGEX.test(value)) {
      setLocalError("Только русские буквы");
    } else {
      setLocalError("");
    }
  };

  const submit = () => {
    const trimmed = name.trim();
    if (!trimmed || localError) return;

    onAdd(trimmed);
  };

  const isDisabled = !name.trim() || !!localError;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white w-[360px] rounded-xl p-5 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-3 top-3 text-gray-400 hover:text-black cursor-pointer"
        >
          ✕
        </button>

        <h2 className="font-medium mb-4">
          {categoryName} - добавить подкатегорию
        </h2>

        <div className="mb-3 space-y-1">
          <label className="text-xs text-gray-500">Подкатегория</label>

          <input
            value={name}
            onChange={handleChange}
            className={`w-full border-b outline-none py-1 transition
              ${localError || error
                ? "border-red-400 focus:border-red-500"
                : "border-gray-300 focus:border-black"
              }`}
            placeholder="Например: Классические"
          />
        </div>

        {(localError || error) && (
          <div className="mb-2 px-3 py-2 rounded-lg bg-red-50 text-red-600 text-xs">
            {localError || error}
          </div>
        )}

        <button
          onClick={submit}
          disabled={isDisabled}
          className="w-full py-2 rounded-full cursor-pointer bg-yellow-400 border-yellow-500 border text-white font-medium
            hover:bg-yellow-500 transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Добавить
        </button>
      </div>
    </div>
  );
}

export default AddSubcategoryModal;

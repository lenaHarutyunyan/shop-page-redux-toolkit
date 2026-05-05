import { useState } from "react";
import UploadImageLuxury from "../UploadImageLuxury";
import Modal from "./Modal";

const RU_ONLY_REGEX = /^[А-Яа-яЁё\s]+$/;

function AddCategoryModal({
  onClose,
  onSave,
  error,
  defaultGenderKey = "woman",
}) {
  const [genderKey, setGenderKey] = useState(defaultGenderKey);
  const [name, setName] = useState("");
  const [images, setImages] = useState([]);
  const [localError, setLocalError] = useState("");

  const handleNameChange = (e) => {
    const value = e.target.value;

    if (!value) {
      setName("");
      setLocalError("");
      return;
    }

    if (!RU_ONLY_REGEX.test(value)) {
      setLocalError("Только русские буквы");
      return;
    }

    setName(value);
    setLocalError("");
  };

  const submit = () => {
    const trimmed = name.trim();

    if (!trimmed) {
      setLocalError("Название не может быть пустым");
      return;
    }

    if (!images.length) {
      setLocalError("Добавьте фотографию");
      return;
    }

    onSave({
      genderKey,
      name: trimmed,
      image: images[0].data_url,
    });

    setName("");
    setImages([]);
    setLocalError("");
  };

  const isDisabled =
    !name.trim() || !!localError || images.length === 0;

  return (
    <Modal title="Добавить категорию" onClose={onClose} width="w-[420px]">
      <div className="space-y-4">
        <div className="flex gap-3">
          <button
            onClick={() => setGenderKey("woman")}
            className={`flex-1 h-11 rounded-xl border text-sm transition cursor-pointer
              ${genderKey === "woman"
                ? "border-pink-500 text-pink-600 bg-pink-50"
                : "border-black/10 text-black/50 hover:border-black/20"}`}
          >
            Женщинам
          </button>

          <button
            onClick={() => setGenderKey("man")}
            className={`flex-1 h-11 rounded-xl border text-sm transition cursor-pointer
              ${genderKey === "man"
                ? "border-blue-500 text-blue-600 bg-blue-50"
                : "border-black/10 text-black/50 hover:border-black/20"}`}
          >
            Мужчинам
          </button>
        </div>

        <div className="space-y-1">
          {(localError || error) && (
            <div className="text-xs text-red-500 font-medium">
              {localError || error}
            </div>
          )}

          <div className="text-xs text-black/55">Категория</div>
          <input
            value={name}
            onChange={handleNameChange}
            placeholder="Например: Кольца"
            className={`w-full h-11 rounded-xl border px-3 outline-none
              ${(localError || error)
                ? "border-red-400"
                : "border-black/10 focus:border-black/30"}`}
          />
        </div>

        <UploadImageLuxury images={images} setImages={setImages} />

        <button
          onClick={submit}
          disabled={isDisabled}
          className="w-full h-11 rounded-full  bg-yellow-400 border-yellow-500 border text-white cursor-pointer
            disabled:opacity-40" 
        >
          Добавить
        </button>
      </div>
    </Modal>
  );
}

export default AddCategoryModal;

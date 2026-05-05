import { useDispatch } from "react-redux";
import { useState } from "react";
import Modal from "./Modal";
import {
  clearPriceFilter,
  setPriceFilter,
} from "../../store/slices/catalogSlice";

function PriceFilterModal({ onClose }) {
  const dispatch = useDispatch();

  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [error, setError] = useState("");

  const onlyDigits = (v) => /^\d*$/.test(v);

  const handleMinChange = (e) => {
    const v = e.target.value;
    if (!onlyDigits(v)) {
      setError("Разрешены только цифры");
      return;
    }
    setMin(v);
    setError("");
  };

  const handleMaxChange = (e) => {
    const v = e.target.value;
    if (!onlyDigits(v)) {
      setError("Разрешены только цифры");
      return;
    }
    setMax(v);
    setError("");
  };

  const apply = () => {
    const minNum = min ? Number(min) : null;
    const maxNum = max ? Number(max) : null;

    if (minNum !== null && maxNum !== null && minNum > maxNum) {
      setError("«Цена до» должна быть больше или равна «Цена от»");
      return;
    }

    dispatch(
      setPriceFilter({
        min: minNum,
        max: maxNum,
      })
    );

    onClose();
  };

  const reset = () => {
    dispatch(clearPriceFilter());
    setMin("");
    setMax("");
    setError("");
    onClose();
  };

  const disabled = !!error;

  return (
    <Modal title="Фильтр по цене" onClose={onClose} width="w-[360px]">
      <div className="space-y-4">
        <div>
          <div className="text-sm mb-1">Цена от</div>
          <input
            value={min}
            onChange={handleMinChange}
            inputMode="numeric"
            placeholder="1000"
            className="w-full h-10 border-b outline-none"
          />
        </div>

        <div>
          <div className="text-sm mb-1">Цена до</div>
          <input
            value={max}
            onChange={handleMaxChange}
            inputMode="numeric"
            placeholder="3000"
            className="w-full h-10 border-b outline-none"
          />
        </div>

        {error && <div className="text-sm text-red-500">{error}</div>}

        <div className="flex justify-between pt-4">
          <button
            onClick={reset}
            className="text-sm cursor-pointer text-black/50 hover:text-black"
          >
            Сбросить
          </button>

          <button
            onClick={apply}
            disabled={disabled}
            className={`px-6 h-10 rounded-full cursor-pointer text-white transition
              ${
                disabled
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-yellow-400 hover:bg-yellow-500"
              }`}
          >
            Применить
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default PriceFilterModal;

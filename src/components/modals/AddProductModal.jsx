import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Modal from "./Modal";
import UploadImageLuxury from "../UploadImageLuxury";
import GenderSwitch from "../GenderSwitch";
import CategoryBar from "../CategoryBar";
import SubcategoryBar from "../SubcategoryBar";
import {
  addProduct,
  clearError,
} from "../../store/slices/catalogSlice";

const ARTICLE_REGEX = /^[A-Za-z0-9-_]+$/;
const PRICE_REGEX = /^[0-9]+$/;

function AddProductModal({ onClose }) {
  const dispatch = useDispatch();

  const {
    selectedGender,
    selectedCategoryId,
    selectedSubcategoryId,
    error,
  } = useSelector(s => s.catalog);

  const [article, setArticle] = useState("");
  const [price, setPrice] = useState("");
  const [images, setImages] = useState([]);

  const [articleError, setArticleError] = useState("");
  const [priceError, setPriceError] = useState("");

  const handleClose = () => {
    dispatch(clearError());
    onClose();
  };

  const isDisabled =
    !selectedGender ||
    !selectedCategoryId ||
    !selectedSubcategoryId ||
    !article.trim() ||
    !price.trim() ||
    images.length === 0 ||
    articleError ||
    priceError;

  const submit = async () => {
    if (isDisabled) return;

    try {
      await dispatch(
        addProduct({
          genderKey: selectedGender,
          categoryId: selectedCategoryId,
          subcategoryId: selectedSubcategoryId,
          product: {
            article: article.trim(),
            price: Number(price.trim()),
            image: images[0].data_url,
          },
        })
      ).unwrap();

      handleClose();
    } catch {}
  };

  return (
    <Modal title="Добавить изделие" onClose={handleClose} width="w-[860px]">
      <div className="space-y-6">

        <div className="flex gap-6 items-start overflow-hidden ">
          <GenderSwitch />

          <div className="flex-1 min-w-0 space-y-4 overflow-hidden">
            <CategoryBar showAdd={false} />
            {selectedCategoryId && <SubcategoryBar showAdd={false} />}
          </div>
        </div>

        <div className="grid grid-cols-[220px_1fr] gap-6 pt-2">
          <UploadImageLuxury images={images} setImages={setImages} />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm mb-1">Артикул</div>

              {(articleError || error) && (
                <div className="text-xs text-red-500 font-medium mb-1">
                  {articleError || error}
                </div>
              )}

              <input
                value={article}
                onChange={(e) => {
                  const v = e.target.value;
                  setArticle(v);
                  dispatch(clearError());

                  if (!v) {
                    setArticleError("");
                  } else if (!ARTICLE_REGEX.test(v)) {
                    setArticleError("Только английские буквы, цифры, - и _");
                  } else {
                    setArticleError("");
                  }
                }}
                placeholder="WR-W-001"
                className={`w-full h-11 border-b outline-none
                  ${articleError || error
                    ? "border-red-400 focus:border-red-500"
                    : "border-gray-300 focus:border-black"
                  }`}
              />
            </div>

            <div>
              <div className="text-sm mb-1">Цена</div>

              {priceError && (
                <div className="text-xs text-red-500 font-medium mb-1">
                  {priceError}
                </div>
              )}

              <input
                value={price}
                onChange={(e) => {
                  const v = e.target.value;
                  setPrice(v);

                  if (!v) {
                    setPriceError("");
                  } else if (!PRICE_REGEX.test(v)) {
                    setPriceError("Только цифры");
                  } else {
                    setPriceError("");
                  }
                }}
                placeholder="18900"
                inputMode="numeric"
                className={`w-full h-11 border-b outline-none
                  ${priceError
                    ? "border-red-400 focus:border-red-500"
                    : "border-gray-300 focus:border-black"
                  }`}
              />
            </div>

          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button
            onClick={submit}
            disabled={isDisabled}
            className="
              px-10 h-11 rounded-full
              bg-yellow-400 border-yellow-500 border text-white font-medium
              hover:bg-yellow-500 transition
              disabled:opacity-40 disabled:cursor-not-allowed
            "
          >
            Добавить
          </button>
        </div>

      </div>
    </Modal>
  );
}

export default AddProductModal;

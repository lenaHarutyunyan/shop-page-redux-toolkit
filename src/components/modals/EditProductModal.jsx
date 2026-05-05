import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import Modal from "./Modal";
import UploadImageLuxury from "../UploadImageLuxury";
import {
  editProduct,
  clearEditingProduct,
} from "../../store/slices/catalogSlice";

const ARTICLE_REGEX = /^[A-Za-z0-9-_]+$/;
const PRICE_REGEX = /^[0-9]+$/;

function EditProductModal() {
  const dispatch = useDispatch();
  const product = useSelector(s => s.catalog.editingProduct);

  const [article, setArticle] = useState("");
  const [price, setPrice] = useState("");
  const [images, setImages] = useState([]);

  const [articleError, setArticleError] = useState(false);
  const [priceError, setPriceError] = useState(false);

  useEffect(() => {
    if (!product) return;

    setArticle(product.article || "");
    setPrice(String(product.price || ""));
    setImages(
      product.image
        ? [{ data_url: product.image }]
        : []
    );
  }, [product]);

  if (!product) return null;

  const isDisabled =
    !article.trim() ||
    !price ||
    articleError ||
    priceError;

  const close = () => {
    dispatch(clearEditingProduct());
  };

  const save = async () => {
    if (isDisabled) return;

    await dispatch(
      editProduct({
        genderKey: product._meta.genderKey,
        categoryId: product._meta.categoryId,
        subcategoryId: product._meta.subcategoryId,
        productId: product.id,
        updates: {
          article: article.trim(),
          price: Number(price),
          image: images[0]?.data_url ?? product.image,
        },
      })
    );

    close();
  };

  return (
    <Modal title="Редактировать изделие" onClose={close} width="w-[860px]">
      <div className="space-y-6">

        <div className="grid grid-cols-[220px_1fr] gap-6">
          <UploadImageLuxury images={images} setImages={setImages} />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm mb-1">Артикул</div>

              {articleError && (
                <div className="text-xs text-red-500 mb-1">
                  Только английские буквы, цифры, - и _
                </div>
              )}

              <input
                value={article}
                onChange={(e) => {
                  const v = e.target.value;
                  setArticle(v);
                  setArticleError(!ARTICLE_REGEX.test(v));
                }}
                className={`w-full h-11 border-b outline-none
                  ${articleError
                    ? "border-red-400 focus:border-red-500"
                    : "border-gray-300 focus:border-black"
                  }`}
              />
            </div>

            <div>
              <div className="text-sm mb-1">Цена</div>

              {priceError && (
                <div className="text-xs text-red-500 mb-1">
                  Только цифры
                </div>
              )}

              <input
                value={price}
                onChange={(e) => {
                  const v = e.target.value;
                  setPrice(v);
                  setPriceError(!PRICE_REGEX.test(v));
                }}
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
            onClick={save}
            disabled={isDisabled}
            className="
              px-10 h-11 rounded-full
              bg-yellow-400 text-white font-medium

              hover:bg-yellow-500 transition
              disabled:opacity-40 disabled:cursor-not-allowed
            "
          >
            Сохранить
          </button>
        </div>

      </div>
    </Modal>
  );
}

export default EditProductModal;

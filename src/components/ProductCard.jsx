import { useDispatch, useSelector } from "react-redux";
import { selectEditMode, deleteProduct, setEditingProduct } from "../store/slices/catalogSlice";
import EditActions from "./EditActions";
import Modal from "./modals/Modal";
import { useState } from "react";

function ProductCard({ product }) {
  const dispatch = useDispatch();
  
  const editMode = useSelector(selectEditMode);
  
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleDeleteProduct = () => {
    console.log("DELETE PRODUCT PAYLOAD", {
      genderKey: product._meta.genderKey,
      categoryId: product._meta.categoryId,
      subcategoryId: product._meta.subcategoryId,
      productId: product.id,
    });

    dispatch(deleteProduct({
      genderKey: product._meta.genderKey,
      categoryId: product._meta.categoryId,
      subcategoryId: product._meta.subcategoryId,
      productId: product.id,
    }));

    setDeleteTarget(null);  
  };

  return (
    <div className="relative group">
      <div
        className={`
          bg-white cursor-pointer rounded-xl border border-[#d4af37] p-2
          hover:border-black/20 hover:shadow-sm transition
          ${editMode ? "pointer-events-none opacity-90" : ""}
        `}
      >
        <div className="w-full aspect-[4/3] rounded-lg overflow-hidden bg-black/5">
          {product?.image ? (
            <img
              src={product.image}
              alt={product.article || ""}
              draggable={false}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full" />
          )}
        </div>

        <div className="mt-2 text-[11px] text-black/70">
          {product?.article}
        </div>
        <div className="text-[11px] font-semibold">
          {Number(product?.price || 0)} ₽
        </div>
      </div>

      {editMode && (
        <div className="absolute top-0 right-0 rounded-full shadow">
          <EditActions
            onEdit={() => {
              dispatch(setEditingProduct(product));
            }}
            onDelete={() => {
              setDeleteTarget(product);  
            }}
          />
        </div>
      )}

      {deleteTarget && (
        <Modal
          title="Удалить продукт?"
          onClose={() => setDeleteTarget(null)}
        >
          <div className="space-y-5">
            <p className="text-sm text-black/70">
              Продукт <b>{deleteTarget.article}</b> будет удалён. Это действие нельзя отменить.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="flex-1 h-10 rounded-full border border-black/20"
              >
                Отмена
              </button>
              <button
                onClick={handleDeleteProduct}
                className="flex-1 h-10 rounded-full cursor-pointer  bg-red-500 text-white"
              >
                Удалить
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default ProductCard;

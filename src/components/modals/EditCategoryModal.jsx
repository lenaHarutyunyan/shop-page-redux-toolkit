import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import Modal from "./Modal";
import {
  updateCategory,
  clearEditingCategory,
} from "../../store/slices/catalogSlice";

function EditCategoryModal() {
  const dispatch = useDispatch();
  const category = useSelector(s => s.catalog.editingCategory);

  const [name, setName] = useState("");

  useEffect(() => {
    if (category) {
      setName(category.name);
    }
  }, [category]);

  if (!category) return null;

  const save = () => {
    if (!name.trim()) return;

    dispatch(
      updateCategory({
        genderKey: category.genderKey,
        categoryId: category.id,
        name,
        image: category.image ?? null,
      })
    );

    dispatch(clearEditingCategory());
  };

  return (
    <Modal
      title="Редактировать категорию"
      onClose={() => dispatch(clearEditingCategory())}
      width="w-[360px]"
    >
      <div className="space-y-4">
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full h-10 border-b outline-none"
          placeholder="Название категории"
          autoFocus
        />

        <button
          onClick={save}
          className="w-full h-10 rounded-full cursor-pointer bg-black text-white hover:bg-black/90 transition"
        >
          Сохранить
        </button>
      </div>
    </Modal>
  );
}

export default EditCategoryModal;

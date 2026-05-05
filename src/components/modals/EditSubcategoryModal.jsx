import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import Modal from "./Modal";
import {
  updateSubcategory,
  clearEditingSubcategory,
} from "../../store/slices/catalogSlice";

function EditSubcategoryModal() {
  const dispatch = useDispatch();
  const subcategory = useSelector(s => s.catalog.editingSubcategory);

  const [name, setName] = useState("");

  useEffect(() => {
    if (subcategory) {
      setName(subcategory.name);
    }
  }, [subcategory]);

  if (!subcategory) return null;

  const save = () => {
    if (!name.trim()) return;

    dispatch(
      updateSubcategory({
        genderKey: subcategory.genderKey,
        categoryId: subcategory.categoryId,
        subcategoryId: subcategory.id,
        name,
      })
    );

    dispatch(clearEditingSubcategory());
  };

  return (
    <Modal
      title="Редактировать подкатегорию"
      onClose={() => dispatch(clearEditingSubcategory())}
      width="w-[360px]"
    >
      <div className="space-y-4">
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full h-10 border-b outline-none"
          placeholder="Название подкатегории"
          autoFocus
        />

        <button
          onClick={save}
          className="w-full h-10 cursor-pointer rounded-full bg-black text-white hover:bg-black/90 transition"
        >
          Сохранить
        </button>
      </div>
    </Modal>
  );
}

export default EditSubcategoryModal;

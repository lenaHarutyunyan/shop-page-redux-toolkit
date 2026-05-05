import { useDispatch, useSelector } from "react-redux";
import { useState, useRef } from "react";
import {
  setSubcategory,
  selectSubcategories,
  addSubcategory,
  clearError,
  selectActiveCategory,
  selectEditMode,
  deleteSubcategory,
  setEditingSubcategory,
} from "../store/slices/catalogSlice";
import AddSubcategoryModal from "./modals/AddSubcategoryModal";
import EditActions from "./EditActions";
import Modal from "./modals/Modal";
import { useNavigate } from "react-router-dom";

function SubcategoryBar({ showAdd = true }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const subs = useSelector(selectSubcategories) || [];
  const activeCategory = useSelector(selectActiveCategory);
  const selectedId = useSelector((s) => s.catalog.selectedSubcategoryId);
  const selectedGender = useSelector((s) => s.catalog.selectedGender);
  const selectedCategoryId = useSelector((s) => s.catalog.selectedCategoryId);
  const error = useSelector((s) => s.catalog.error);
  const editMode = useSelector(selectEditMode);

  const [open, setOpen] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);

  const scrollRef = useRef(null);
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const onMouseDown = (e) => {
    isDown.current = true;
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft.current = scrollRef.current.scrollLeft;
  };

  const stopDrag = () => {
    isDown.current = false;
  };

  const onMouseMove = (e) => {
    if (!isDown.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.2;
    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const openModal = () => {
    dispatch(clearError());
    setOpen(true);
  };

  const closeModal = () => {
    dispatch(clearError());
    setOpen(false);
  };

  const handleAdd = async (name) => {
    if (!selectedGender || !selectedCategoryId) return;

    try {
      await dispatch(
        addSubcategory({
          genderKey: selectedGender,
          categoryId: selectedCategoryId,
          name,
        })
      ).unwrap();
      closeModal();
    } catch {}
  };

  if (!selectedCategoryId || !activeCategory) return null;

  return (
    <>
      <div className="relative w-full min-w-0">
        <div className="pointer-events-none absolute right-[44px] top-0 h-full w-6 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="flex items-center gap-3 w-full min-w-0">
          <div
            ref={scrollRef}
            onMouseDown={onMouseDown}
            onMouseUp={stopDrag}
            onMouseLeave={stopDrag}
            onMouseMove={onMouseMove}
            className="flex-1 min-w-0 overflow-x-auto no-scrollbar select-none"
          >
            <div className="flex gap-6 whitespace-nowrap px-1 py-2">
              {subs.map((s) => {
                const active = selectedId === s.id;

                return (
                  <div key={s.id} className="relative">
                    <div className="flex justify-between items-center w-full">
                      <button
                        onClick={() => {
                          if (editMode) return;
                          dispatch(setSubcategory(s.id));
                          navigate(`/${selectedGender}/${activeCategory.slug}/${s.slug}`);
                        }}
                        className={`relative pb-2 text-sm  cursor-pointer   transition ${active ? "text-black" : "text-black/40 hover:text-black"}`}
                      >
                        {s.name}
                        <span
                          className={`absolute left-0 -bottom-[1px] h-[2px] w-full transition ${active ? "bg-black" : "bg-transparent"}`}
                        />
                      </button>

                      {editMode && (
                        <div className="flex gap-2">
                          <EditActions
                            onEdit={() => {
                              dispatch(setEditingSubcategory({ ...s, genderKey: selectedGender, categoryId: selectedCategoryId }));
                            }}
                            onDelete={() => setDeleteTarget(s)}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {showAdd && !editMode && (
            <button
              onClick={openModal}
              className="shrink-0 w-9 h-9 rounded-lg border border-black/20 bg-white hover:border-black/40 transition flex items-center justify-center cursor-pointer text-lg text-black/60"
            >
              +
            </button>
          )}
        </div>
      </div>

      {open && (
        <AddSubcategoryModal
          categoryName={activeCategory.name}
          onAdd={handleAdd}
          onClose={closeModal}
          error={error}
        />
      )}

      {deleteTarget && (
        <Modal title="Удалить подкатегорию?" onClose={() => setDeleteTarget(null)}>
          <div className="space-y-5">
            <p className="text-sm text-black/70">
              Подкатегория <b>{deleteTarget.name}</b> будет удалена вместе со всеми товарами. Это действие нельзя отменить.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="flex-1 h-10 rounded-full border cursor-pointer border-black/20"
              >
                Отмена
              </button>
              <button
                onClick={() => {
                  dispatch(
                    deleteSubcategory({
                      genderKey: selectedGender,
                      categoryId: selectedCategoryId,
                      subcategoryId: deleteTarget.id,
                    })
                  );
                  setDeleteTarget(null);
                }}
                className="flex-1 h-10 rounded-full cursor-pointer bg-red-500 text-white"
              >
                Удалить
              </button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}

export default SubcategoryBar;

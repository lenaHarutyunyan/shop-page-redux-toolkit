import { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  addCategory,
  selectCategories,
  clearError,
  setCategory,
  selectEditMode,
  deleteCategory,
  setEditingCategory,
} from "../store/slices/catalogSlice";
import AddCategoryModal from "./modals/AddCategoryModal";
import EditActions from "./EditActions";
import Modal from "./modals/Modal";

function CategoryBar({ showAdd = true }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const selectedGender = useSelector(s => s.catalog.selectedGender);
  const selectedCategoryId = useSelector(s => s.catalog.selectedCategoryId);
  const categories = useSelector(selectCategories) || [];
  const error = useSelector(s => s.catalog.error);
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
    const walk = (x - startX.current) * 1.1;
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

  const handleAdd = async ({ name, image }) => {
    if (!selectedGender) return;

    try {
      await dispatch(
        addCategory({
          genderKey: selectedGender,
          name,
          image,
        })
      ).unwrap();
      closeModal();
    } catch { }
  };

  if (!selectedGender) return null;

  return (
    <>
      <div className="relative w-full min-w-0">
        <div className="flex items-center gap-3 w-full min-w-0">
          <div
            ref={scrollRef}
            onMouseDown={onMouseDown}
            onMouseUp={stopDrag}
            onMouseLeave={stopDrag}
            onMouseMove={onMouseMove}
            className="flex-1 min-w-0 overflow-x-auto no-scrollbar select-none"
          >
            <div className="flex gap-4 px-2 py-1">
              {categories.map(c => {
                const active = selectedCategoryId === c.id;

                return (
                  <div key={c.id} className="relative shrink-0">
                    <button
                      disabled={editMode}
                      onClick={() => {
                        dispatch(setCategory(c.id));
                        navigate(`/${selectedGender}/${c.slug}`);
                      }}
                      className={`
                        w-[115px] h-[82px] rounded-2xl
                        flex flex-col items-center justify-center gap-1
                        transition-all duration-300
                        ${active
                          ? "scale-105 border border-black shadow-[0_8px_24px_rgba(0,0,0,.15)]"
                          : "border border-black/10 hover:scale-[1.02] hover:shadow-sm cursor-pointer"
                        }
                        ${editMode ? "opacity-80" : ""}`}
                    >
                      <div
                        className={`w-12 h-12 rounded-full overflow-hidden flex items-center justify-center
                          ${active ? "bg-white ring-2 ring-black/20" : "bg-black/5 border border-black/10"}`}
                      >
                        {c.image ? (
                          <img
                            src={c.image}
                            alt={c.name}
                            draggable={false}
                            className="w-full h-full select-none"
                          />
                        ) : (
                          <span className="text-xs">+</span>
                        )}
                      </div>

                      <div
                        className={`text-[11px] text-center line-clamp-1
                          ${active ? "text-black font-medium" : "text-black/70"}`}
                      >
                        {c.name}
                      </div>
                    </button>

                    {editMode && (
                      <div className="absolute -top-2 -right-2 z-10 flex gap-2">
                        <EditActions
                          onEdit={() => {
                            dispatch(setEditingCategory({
                              ...c,
                              genderKey: selectedGender,
                            }));
                          }}
                          onDelete={() => setDeleteTarget(c)}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {showAdd && !editMode && (
            <button
              onClick={openModal}
              className="shrink-0 w-[74px] h-[74px] rounded-2xl
              border border-dashed border-black/25 bg-white
              flex items-center justify-center text-2xl text-black/60
              hover:border-black/50 hover:shadow-md cursor-pointer"
            >
              +
            </button>
          )}
        </div>
      </div>

      {open && (
        <AddCategoryModal
          onClose={closeModal}
          onSave={handleAdd}
          error={error}
        />
      )}

      {deleteTarget && (
        <Modal
          title="Удалить категорию?"
          onClose={() => setDeleteTarget(null)}
        >
          <div className="space-y-5">
            <p className="text-sm text-black/70">
              Категория <b>{deleteTarget.name}</b> будет удалена вместе со всеми
              подкатегориями и товарами. Это действие нельзя отменить.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="flex-1 h-10 rounded-full border border-black/20"
              >
                Отмена
              </button>
              <button
                onClick={() => {
                  dispatch(
                    deleteCategory({
                      genderKey: selectedGender,
                      categoryId: deleteTarget.id,
                    })
                  );
                  setDeleteTarget(null);
                }}
                className="flex-1 h-10 rounded-full bg-red-500 text-white"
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

export default CategoryBar;

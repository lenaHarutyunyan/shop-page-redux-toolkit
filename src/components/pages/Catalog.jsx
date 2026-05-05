import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { setCategory } from "../../store/slices/catalogSlice";
import AddCategoryModal from "../AddCategoryModal";

function Catalog({ showAdd = true }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { genderKey } = useParams(); 
  const { catalog } = useSelector((s) => s.catalog);
  const [open, setOpen] = useState(false);

  if (!["woman", "man"].includes(genderKey)) {
    return <div className="p-6">Каталог не найден</div>;
  }

  const categories =
    catalog?.data?.find((g) => g.genderKey === genderKey)?.categories || [];

  return (
    <>
      <div className="flex gap-6 mb-6">
        <button
          onClick={() => navigate("/woman")}
          className={`font-medium ${genderKey === "woman"
            ? "border-b-2 border-black"
            : "text-black/50"
            }`}
        >
          WOMAN
        </button>

        <button
          onClick={() => navigate("/man")}
          className={`font-medium ${genderKey === "man"
            ? "border-b-2 border-black"
            : "text-black/50"
            }`}
        >
          MAN
        </button>
      </div>

      <div className="flex gap-3 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              dispatch(setCategory(cat.id));
              navigate(`/${genderKey}/${cat.slug}`);
            }}
            className="w-24 h-20 border rounded-xl hover:border-black transition"
          >
            {cat.name}
          </button>
        ))}

        {showAdd && (
          <button
            onClick={() => setOpen(true)}
            className="w-24 h-20 border border-dashed rounded-xl"
          >
            +
          </button>
        )}
      </div>

      {open && showAdd && (
        <AddCategoryModal
          genderKey={genderKey}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

export default Catalog;

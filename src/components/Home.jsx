import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import {
  fetchCatalog,
  selectVisibleProducts,
  setGender,
  setCategory,
  setSubcategory,
  selectCategoryBySlug,
  selectSubcategoryBySlug,
  toggleEditMode,
  selectEditMode,
} from "../store/slices/catalogSlice";

import GenderSwitch from "./GenderSwitch";
import CategoryBar from "./CategoryBar";
import SubcategoryBar from "./SubcategoryBar";
import ProductCard from "./ProductCard";
import PriceFilterModal from "./modals/PriceFilterModal";
import AddProductModal from "./modals/AddProductModal";
import EditProductModal from "./modals/EditProductModal";
import EditCategoryModal from "./modals/EditCategoryModal";
import EditSubcategoryModal from "./modals/EditSubcategoryModal";

function Home() {
  const dispatch = useDispatch();
  const { genderKey, categorySlug, subSlug } = useParams();

  const editMode = useSelector(selectEditMode);
  const products = useSelector(selectVisibleProducts);
  const selectedCategoryId = useSelector(
    (s) => s.catalog.selectedCategoryId
  );

  const categoryFromSlug = useSelector((state) =>
    categorySlug ? selectCategoryBySlug(state, categorySlug) : null
  );

  const subcategoryFromSlug = useSelector((state) =>
    subSlug ? selectSubcategoryBySlug(state, subSlug) : null
  );

  const [openAddProduct, setOpenAddProduct] = useState(false);
  const [openFilter, setOpenFilter] = useState(false);

  useEffect(() => {
    dispatch(fetchCatalog());
  }, [dispatch]);

  useEffect(() => {
    if (genderKey === "woman" || genderKey === "man") {
      dispatch(setGender(genderKey));
    }
  }, [genderKey, dispatch]);

  useEffect(() => {
    if (categoryFromSlug) {
      dispatch(setCategory(categoryFromSlug.id));
    }
  }, [categoryFromSlug, dispatch]);

  useEffect(() => {
    if (subcategoryFromSlug) {
      dispatch(setSubcategory(subcategoryFromSlug.id));
    }
  }, [subcategoryFromSlug, dispatch]);

  return (
    <div className="bg-gradient-to-br from-white via-[#f9f6ee] to-[#e8d8a8] min-h-[calc(100vh-74px)]">
      <div className="mx-auto max-w-[1200px] px-6 py-8">
        <div className="bg-white rounded-2xl border border-black/10 shadow-sm p-6 space-y-5">
          <div className="flex gap-6 items-start">
            <GenderSwitch />

            <div className="flex-1 min-w-0 overflow-hidden">
              <CategoryBar />
            </div>
          </div>

          {selectedCategoryId && <SubcategoryBar />}

          <div className="flex justify-between items-center pt-2">
            <div className="text-sm text-black/50">
              {products.length} товаров
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => dispatch(toggleEditMode())}
                className={`
                    h-10 px-4 rounded-full text-sm transition border cursor-pointer
                    ${editMode
                    ? "bg-yellow-400 text-white border-yellow-500 hover:bg-yellow-500"
                    : "bg-white border-black/20 hover:bg-black/5"
                  }
                  `}
              >
                {editMode ? "Готово" : "Редактировать каталог"}
              </button>

              <button
                onClick={() => setOpenFilter(true)}
                className="h-10 px-4 rounded-full border cursor-pointer border-black/15 bg-white text-sm hover:bg-black/5 transition"
              >
                Фильтр
              </button>

              {!editMode && (
                <button
                  onClick={() => setOpenAddProduct(true)}
                  className="h-10 px-5  cursor-pointer rounded-full bg-yellow-400 border-yellow-500 border text-white font-medium hover:bg-yellow-500 transition"
                >
                  + Добавить продукт
                </button>
              )}

            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>

      {openAddProduct && (
        <AddProductModal onClose={() => setOpenAddProduct(false)} />
      )}

      {openFilter && (
        <PriceFilterModal onClose={() => setOpenFilter(false)} />
      )}
      <EditCategoryModal />
      <EditSubcategoryModal />
      <EditProductModal />

    </div>
  );
}

export default Home;

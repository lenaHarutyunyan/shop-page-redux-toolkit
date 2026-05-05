import { useSelector } from "react-redux";
import { selectVisibleProducts } from "../store/slices/catalogSlice";
import ProductCard from "./ProductCard";

function ProductGrid() {
  const products = useSelector(selectVisibleProducts);

  if (!products.length) return null;

  return (
    <div
      className="
        grid grid-cols-2
        bg-white rounded-xl border border-[#d4af37]
        sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6
        gap-4
        px-4 sm:px-6
        -mx-2 sm:-mx-4
      "
    >
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

export default ProductGrid;

import CategoryBar from "../components/CategoryBar";
import SubcategoryBar from "../components/SubcategoryBar";
import ProductGrid from "../components/ProductGrid";
import GenderSwitch from "../components/GenderSwitch";
import Header from "../components/Header";

function CatalogPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="max-w-[1400px] mx-auto px-6 pt-6 space-y-6">
        <GenderSwitch />
        <CategoryBar />
        <SubcategoryBar />
        <ProductGrid />
      </div>
    </div>
  );
}

export default CatalogPage;

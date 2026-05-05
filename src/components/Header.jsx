import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import LenaJewelleryLogo from "./logo";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { resetFilters, setSearchQuery } from "../store/slices/catalogSlice";

function Header() {
  const dispatch = useDispatch();

  return (
    <header className="bg-white relative overflow-visible ">
      <div
        className="absolute bottom-0 left-0 right-0 h-[1.5px]
        bg-[linear-gradient(90deg,#E6C36A_0%,#F5E6B8_40%,#C9A24D_70%,#FFF1C1_100%)]"
      />

      <div className="mx-auto max-w-[1200px] px-2 py-[1px] flex items-center justify-between">
        <Link
          to="/"
          onClick={() => dispatch(resetFilters())}
          className="overflow-visible mt-[2px] "
        >
          <LenaJewelleryLogo />
        </Link>

        <div className="relative w-[420px] max-w-[55vw] mt-[6px]">
          <input
            className="w-full h-10 rounded-full bg-gray-100 px-5 pr-12 outline-none border border-transparent focus:border-black/15"
            placeholder="Поиск"
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          />

          <div className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white border border-black/10 flex items-center justify-center">
            <MagnifyingGlassIcon className="w-5 h-5" />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;

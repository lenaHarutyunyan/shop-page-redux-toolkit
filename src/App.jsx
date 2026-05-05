import Header from "./components/Header";
import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:genderKey" element={<Home />} />
        <Route path="/:genderKey/:categorySlug" element={<Home />} />
        <Route
          path="/:genderKey/:categorySlug/:subSlug"
          element={<Home />}
        />
      </Routes>
    </>
  );
}

export default App;

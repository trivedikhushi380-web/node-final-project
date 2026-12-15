
import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Collection from "./pages/Collection";
import CatalogData from "./pages/catalogData";
import Account from "./pages/Account";
import Sale from "./pages/Sale";
import Catalog from "./pages/Catalog";
import Blog from "./pages/Blog";
import About from "./pages/About";

import Addproduct from "./Admin/pages/Addproducts";

import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/blog" element={<Blog />} />

        <Route path="/about" element={<About />} />
        <Route path="/about-us" element={<About />} />

        <Route path="/account" element={<Account />} />

        <Route path="/sale" element={<Sale />} />

        <Route path="/collection" element={<Collection />} />

        <Route path="/catalog" element={<Catalog />} />

        <Route
          path="/catalog/product/:id"
          element={<CatalogData />}
        />

        <Route
          path="/admin/addproducts"
          element={<Addproduct />}
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;

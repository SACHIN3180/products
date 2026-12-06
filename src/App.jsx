
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

import "./App.css";
import Product from "./pages/Product";
import ProductDetails from "./pages/ProductDetails";
import ProductAPI from "./pages/ProductAPI";
import ProductDetailsAPI from "./pages/ProductDetailsAPI";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/product" element={<Product />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product-details/:id" element={<ProductDetails />} />
        <Route path="/product" element={<ProductDetails />} />
        <Route path="/product-api" element={<ProductAPI />} />
        <Route path="/product-details-api/:slug" element={<ProductDetailsAPI />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import DynamicPage from "./pages/DynamicPage";

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/page/:slug" element={<DynamicPage />} />
      </Routes>
      <Footer />
    </>
  );
}

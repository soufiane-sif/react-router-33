import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "../component/Layout"
import Contact from "./Contact"
import Home from "./Home"
import About from "./About"


function Markup() {
  return (
   <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default Markup;
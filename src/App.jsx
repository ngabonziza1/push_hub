import React from "react";
import { Routes, Route, Link, BrowserRouter } from "react-router-dom";
import Home from "./Home";
import About from "../About.jsx";
import LibrarySearch from "./components/LibrarySearch";
function App(){
  return(
    <BrowserRouter>
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/library" element={<LibrarySearch />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

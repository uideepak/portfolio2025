import React from "react";
import { Routes, Route } from "react-router-dom";
import HomeScreen from "../Pages/HomeScreen";
import About from "../Pages/About";
import Project from "../Pages/Project";
import Cv from "../Pages/Cv";
import Home from "../Pages/Home";
import Contact from "../Pages/Contact";

export default function PageRouting() {
  return (
    <div>

      <Routes>
        <Route element={<HomeScreen />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/project" element={<Project />} />
          <Route path="/cv" element={<Cv />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </div>
  );
}

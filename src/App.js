import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import BlogList from "./pages/BlogList";
import BlogPage from "./pages/BlogPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/blogs" element={<BlogList />} />
        <Route path="/blog/:id" element={<BlogPage />} />
        <Route path="*" element={<BlogList />} /> {/* fallback to blog list */}
      </Routes>
    </Router>
  );
}

export default App;

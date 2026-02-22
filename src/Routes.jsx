import Home from "./Home";
import MyCourses from "./pages/MyCourses";
import { Routes, Route } from "react-router";

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
            <Home />
        }
      />

      <Route
        path="/Courses"
        element={
            <MyCourses />
        }
      />
    </Routes>
  );
}
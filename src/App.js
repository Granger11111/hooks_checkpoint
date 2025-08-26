import "./App.css";
import AddMovie from "./Components/AddMovie";
import { useState } from "react";
import movies from "./Data/movies";
import useFilter from "./Hooks/useFilter";
import HomePage from "./Components/HomePage";
import { Routes, Route } from "react-router-dom";
import DescriptionPage from "./Components/DescriptionPage";

function App() {
  const [moviesData, setMovies] = useState(movies);
  const [searchTitle, setSearchTitle] = useState("");
  const [searchRating, setSearchRating] = useState(0);

  const filtredMovies = useFilter(moviesData, searchTitle, searchRating);

  const handleAdd = (newMovie) => {
    setMovies([...moviesData, newMovie]);
  };

  return (
    <div className="App">
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              setSearchTitle={setSearchTitle}
              setSearchRating={setSearchRating}
              filtredMovies={filtredMovies}
            />
          }
        />
        <Route path="/addMovie" element={<AddMovie handleAdd={handleAdd} />} />
        <Route
          path="/description/:id"
          element={<DescriptionPage filtredMovies={filtredMovies} />}
        />
      </Routes>
    </div>
  );
}

export default App;

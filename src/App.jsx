import { useState } from "react";
import { mockVinyls } from "./data/mockVinyls";
import { Routes, Route } from "react-router-dom";
import VinylCard from "./components/VinylCard";
import VinylDetail from "./pages/VinylDetail";

function App() {
  const [selectedGenre, setSelectedGenre] = useState("Todos");
  const [search, setSearch] = useState("");

  const genres = [
    "Todos",
    ...new Set(mockVinyls.map((vinyl) => vinyl.genre)),
  ];

  const filteredVinyls = mockVinyls.filter((vinyl) => {
  const matchesGenre =
    selectedGenre === "Todos" ||
    vinyl.genre === selectedGenre;

  const matchesSearch =
    vinyl.artist.toLowerCase().includes(search.toLowerCase()) ||
    vinyl.title.toLowerCase().includes(search.toLowerCase()) ||
    vinyl.label.toLowerCase().includes(search.toLowerCase());

  return matchesGenre && matchesSearch;
});

  return (
    <Routes>
    <Route
      path="/"
      element={
    <main>
      <header className="navbar">
        <h1>VAGA DISCOS</h1>
        <nav>
          <a href="#">Catálogo</a>
          <a href="#">Novedades</a>
          <a href="#">Contacto</a>
        </nav>
      </header>

      <section className="hero">
        <p className="eyebrow">vinilos de música electrónica</p>
        <h2>Selección importada para DJs y coleccionistas.</h2>
        <p className="heroText">
          House, techno, electro, breaks y otras rarezas seleccionadas en Buenos Aires.
        </p>
        <a href="#catalog" className="heroButton">
          Explorar catálogo
        </a>
      </section>

      <section className="catalog" id="catalog">
        <h2>Catálogo</h2>

        <div className="filterBar">
    {genres.map((genre) => (
      <button
        key={genre}
        className={
          selectedGenre === genre
            ? "filterButton active"
            : "filterButton"
        }
        onClick={() => setSelectedGenre(genre)}
      >
        {genre}
      </button>
    ))}
  </div>
  <input
  type="text"
  placeholder="Buscar artista, título o sello..."
  className="searchBar"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  />

        <div className="vinylGrid">
          {filteredVinyls.map((vinyl) => (
  <VinylCard key={vinyl.id} vinyl={vinyl} />
      ))}
        </div>
      </section>
    </main>
    }
    />

    <Route
  path="/vinyl/:id"
  element={<VinylDetail />}
/>
  </Routes>
  );
}

export default App;
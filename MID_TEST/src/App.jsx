import { useState } from "react";
import MainContent, { MOVIES } from "./MainContent";

export default function App() {
  const [selectedMovie, setSelectedMovie] = useState(MOVIES[0]);

  return (
    <div className="app-wrapper">
      <header className="header">
        <span className="header-logo">Anonime</span>

        <nav className="header-nav">
          <a>Home</a>
          <a>List anime</a>
        </nav>

        <div className="header-search">
          <span className="text-gray-400">🔍</span>
          <input type="text" placeholder="Search anime or movie" />
        </div>
      </header>

      {/* Main */}
      <MainContent
        selectedMovie={selectedMovie}
        onSelectMovie={setSelectedMovie}
      />
    </div>
  );
}

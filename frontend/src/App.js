import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CharacterSelect from "./pages/CharacterSelect";
import Game from "./pages/Game";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<CharacterSelect />} />
          <Route path="/game" element={<Game />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

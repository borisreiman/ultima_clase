import { BrowserRouter, Route, Routes } from "react-router-dom"
import Pagina1 from "./pages/Pagina1.tsx"
import Pagina2 from "./pages/Pagina2.tsx"
import Pagina3 from "./pages/Pagina3.tsx"
import Contador from "./components/Contador"
import "./App.css";
import Listados from "./pages/Listado.tsx"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Contador />} />
        <Route path="/pagina1" element={<Pagina1 />} />
        <Route path="/pagina2" element={<Pagina2 />} />
        <Route path="/pagina3" element={<Pagina3 />} />
        <Route path="/listado" element={<Listados />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
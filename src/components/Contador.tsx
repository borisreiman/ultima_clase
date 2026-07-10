import { useState } from "react";
import Navbar from "./Navbar";

const Contador = () => {
  const [numero, setNumero] = useState(0);

  const incrementar = () => {
    if (numero < 10) {
      setNumero(numero + 1);
    }
  };

  const decrementar = () => {
    setNumero(numero - 1);
  };

  const resetear = () => {
    setNumero(0);
  };

  const duplicar = () => {
    setNumero(numero * 2);
  };

  return (
    <>
    <Navbar/>
    <div className="contenedor-principal">
      <label className="contador-label">{numero}</label>

      <div className="contenedor-botones">
        <button onClick={decrementar} className="btn-inacap">
          Restar
        </button>

        <button onClick={resetear} className="btn-inacap">
          Resetear
        </button>

        <button onClick={incrementar} className="btn-inacap">
          Sumar
        </button>

        <button onClick={duplicar} className="btn-inacap">
          Duplicar
        </button>

        
      </div>

      <p className="nota-consola">
        (Revisa la consola para ver cómo cambia la variable en memoria)
      </p>
    </div>
    </>
    
  );
};

export default Contador;
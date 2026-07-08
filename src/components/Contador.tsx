const Contador = () => {
  let numero = 0;

  const incrementar = () => {
    numero = numero + 1;
    console.log("Valor en memoria:", numero);
  };

  const decrementar = () => {
    numero = numero - 1;
    console.log("Valor en memoria:", numero);
  };

  const resetear = () => {
    numero = 0;
    console.log("Valor en memoria:", numero);
  };

  return (
    <div className="contenedor-principal">
      <label className="contador-label">{numero}</label>
      
      <div className="contenedor-botones">
        <button onClick={decrementar} className="btn-inacap">Restar</button>
        <button onClick={resetear} className="btn-inacap">Resetear</button>
        <button onClick={incrementar} className="btn-inacap">Sumar</button>
      </div>
      
      <p className="nota-consola">
        (Revisa la consola para ver cómo cambia la variable en memoria)
      </p>
    </div>
  );
}
export default Contador
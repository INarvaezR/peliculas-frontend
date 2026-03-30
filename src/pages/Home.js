import React from "react";

function Home() {
  return (
    <div className="container mt-4">
      <h1>Bienvenido a la App de Películas 🎬</h1>
      <p>
        Aquí podrás consultar información sobre géneros, directores,
        productoras y tipos de películas.
      </p>

      <hr />

      <h4>Secciones disponibles:</h4>
      <ul>
        <li>Géneros</li>
        <li>Directores</li>
        <li>Productoras</li>
        <li>Tipos</li>
      </ul>
    </div>
  );
}

export default Home;
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMedia, deleteMedia } from "../services/api";

function Media() {

  const [media, setMedia] = useState([]);

  useEffect(() => {
    cargarMedia();
  }, []);

  const cargarMedia = async () => {
    try {
      const res = await getMedia();
      setMedia(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const eliminarMedia = async (id) => {
  const confirmar = window.confirm("¿Seguro que deseas eliminar?");

  if (!confirmar) return;

  try {
    await deleteMedia(id);
    cargarMedia();
  } catch (error) {
    console.error(error);
  }
};

  return (
    <div className="container mt-4">
      <h2>Lista de Películas</h2>

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Título</th>
            <th>Año</th>
            <th>Género</th>
            <th>Director</th>
            <th>Productora</th>
            <th>Tipo</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {media.map((m) => (
            <tr key={m._id}>
              <td>{m._id}</td>
              <td>{m.titulo}</td>
              <td>{m.anioEstreno}</td>
              <td>{m.genero?.nombre}</td>
              <td>{m.director?.nombre}</td>
              <td>{m.productora?.nombre}</td>
              <td>{m.tipo?.nombre}</td>
              <td>
                <Link to={`/editar-media/${m._id}`} className="btn btn-warning">
                  Editar
                </Link>
                <button
                  onClick={() => eliminarMedia(m._id)}
                  className="btn btn-danger ml-2"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Media;
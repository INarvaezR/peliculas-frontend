import React, { useEffect, useState } from "react";
import { useParams, useHistory } from "react-router-dom";
import {
  getMediaById,
  updateMedia,
  getGeneros,
  getDirectores,
  getProductoras,
  getTipos
} from "../services/api";

function EditMedia() {
  const { id } = useParams();
  const history = useHistory();

  const [form, setForm] = useState({
    serial: "",
    titulo: "",
    sinopsis: "",
    url: "",
    imagen: "",
    anioEstreno: "",
    genero: "",
    director: "",
    productora: "",
    tipo: ""
  });

  const [generos, setGeneros] = useState([]);
  const [directores, setDirectores] = useState([]);
  const [productoras, setProductoras] = useState([]);
  const [tipos, setTipos] = useState([]);

  useEffect(() => {
  const cargarDatos = async () => {
    try {
      const res = await getMediaById(id);
      const g = await getGeneros();
      const d = await getDirectores();
      const p = await getProductoras();
      const t = await getTipos();

      setForm({
        serial: res.data.serial || "",
        titulo: res.data.titulo || "",
        sinopsis: res.data.sinopsis || "",
        url: res.data.url || "",
        imagen: res.data.imagen || "",
        anioEstreno: res.data.anioEstreno || "",
        genero: res.data.genero?._id || "",
        director: res.data.director?._id || "",
        productora: res.data.productora?._id || "",
        tipo: res.data.tipo?._id || ""
      });

      setGeneros(g.data);
      setDirectores(d.data);
      setProductoras(p.data);
      setTipos(t.data);

    } catch (error) {
      console.error("Error cargando datos:", error);
    }
  };

  if (id) {
    cargarDatos();
  }
}, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateMedia(id, form);
      alert("Media actualizada");
      history.push("/media");
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert("Error al actualizar");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Editar Media</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="serial"
          value={form.serial}
          onChange={handleChange}
          className="form-control mb-2"
          placeholder="Serial"
        />

        <input
          name="titulo"
          value={form.titulo}
          onChange={handleChange}
          className="form-control mb-2"
          placeholder="Título"
        />

        <input
          name="sinopsis"
          value={form.sinopsis}
          onChange={handleChange}
          className="form-control mb-2"
          placeholder="Sinopsis"
        />

        <input
          name="url"
          value={form.url}
          onChange={handleChange}
          className="form-control mb-2"
          placeholder="URL"
        />

        <input
          name="imagen"
          value={form.imagen}
          onChange={handleChange}
          className="form-control mb-2"
          placeholder="Imagen"
        />

        <input
          name="anioEstreno"
          value={form.anioEstreno}
          onChange={handleChange}
          className="form-control mb-2"
          placeholder="Año"
        />

        {/* GENERO */}
        <select
          name="genero"
          value={form.genero}
          onChange={handleChange}
          className="form-control mb-2"
        >
          <option value="">Seleccione Género</option>
          {generos.map((g) => (
            <option key={g._id} value={g._id}>
              {g.nombre}
            </option>
          ))}
        </select>

        {/* DIRECTOR */}
        <select
          name="director"
          value={form.director}
          onChange={handleChange}
          className="form-control mb-2"
        >
          <option value="">Seleccione Director</option>
          {directores.map((d) => (
            <option key={d._id} value={d._id}>
              {d.nombre}
            </option>
          ))}
        </select>

        {/* PRODUCTORA */}
        <select
          name="productora"
          value={form.productora}
          onChange={handleChange}
          className="form-control mb-2"
        >
          <option value="">Seleccione Productora</option>
          {productoras.map((p) => (
            <option key={p._id} value={p._id}>
              {p.nombre}
            </option>
          ))}
        </select>

        {/* TIPO */}
        <select
          name="tipo"
          value={form.tipo}
          onChange={handleChange}
          className="form-control mb-2"
        >
          <option value="">Seleccione Tipo</option>
          {tipos.map((t) => (
            <option key={t._id} value={t._id}>
              {t.nombre}
            </option>
          ))}
        </select>

        <button className="btn btn-warning">Actualizar</button>
      </form>
    </div>
  );
}

export default EditMedia;
import React, { useState } from 'react';
import axios from 'axios';

function UploadForm({ token }) {
  const [form, setForm] = useState({
    titulo: '',
    autor: '',
    estilo: 'renacentista',
    precio: '',
    imagenes: [],
    ubicacion: '',
  });

  const [mensaje, setMensaje] = useState(null);
  const estilos = ['renacentista', 'abstracto', 'impresionista', 'modernista'];

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({
      ...form,
      [name]: files ? files : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje(null);

    const formData = new FormData();
    formData.append('titulo', form.titulo);
    formData.append('autor', form.autor);
    formData.append('estilo', form.estilo);
    formData.append('precio', form.precio);
    formData.append('ubicacion', form.ubicacion);


    for (let i = 0; i < form.imagenes.length; i++) {
      formData.append('imagenes', form.imagenes[i]);
    }

    try {
      const res = await axios.post('http://localhost:4000/api/cuadros', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });

      setMensaje('Cuadro subido con éxito ✅');
      setForm({
        titulo: '',
        autor: '',
        estilo: 'renacentista',
        precio: '',
        imagenes: [],
      });
    } catch (err) {
      console.error(err);
      setMensaje('❌ Error al subir el cuadro');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Subir nuevo cuadro</h2>

      <input
        type="text"
        name="titulo"
        placeholder="Título"
        value={form.titulo}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-3"
        required
      />

      <input
        type="text"
        name="autor"
        placeholder="Autor"
        value={form.autor}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-3"
        required
      />

      <select
        name="estilo"
        value={form.estilo}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-3"
      >
        {estilos.map((est) => (
          <option key={est} value={est}>{est}</option>
        ))}
      </select>

      <input
        type="number"
        name="precio"
        placeholder="Precio"
        value={form.precio}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-3"
        required
      />

      <input
        type="file"
        name="imagenes"
        accept="image/*"
        multiple
        onChange={handleChange}
        className="w-full mb-3"
        required
      />

      <input
  type="text"
  name="ubicacion"
  placeholder="Ubicación"
  value={form.ubicacion}
  onChange={handleChange}
  className="w-full p-2 border rounded mb-3"
  required
/>


      <button type="submit" className="bg-blue-600 text-white w-full py-2 rounded">
        Subir
      </button>

      {mensaje && <p className="mt-4 text-center font-medium">{mensaje}</p>}
    </form>
  );
}

export default UploadForm;

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';


function CatalogoGrid({ token }) {
  const [cuadros, setCuadros] = useState([]);
  const [filtroAutor, setFiltroAutor] = useState('');
  const [filtroPrecio, setFiltroPrecio] = useState('');
  const [filtroEstilo, setFiltroEstilo] = useState('');
  const [filtroUbicacion, setFiltroUbicacion] = useState('');
  const [cuadroSeleccionado, setCuadroSeleccionado] = useState(null);
  const [modoEdicion, setModoEdicion] = useState(false);
  const estilos = ['renacentista', 'abstracto', 'impresionista', 'modernista'];


const exportarCatalogoDetalladoPDF = async () => {
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageHeight = pdf.internal.pageSize.height;
  const margin = 20;
  const contentWidth = pdf.internal.pageSize.getWidth() - 2 * margin;

  let y = margin;

  for (let i = 0; i < cuadrosFiltrados.length; i++) {
    const cuadro = cuadrosFiltrados[i];

    // Salta de página (menos en la primera)
    if (i !== 0) {
      pdf.addPage();
      y = margin;
    }

    // Nº Inv.
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(14);
    pdf.text(`Nº Inv. ${i + 1}`, margin, y);
    y += 10;

    // Imagen centrada
    const imgUrl = `http://localhost:4000/uploads/${
      cuadro.imagenes ? JSON.parse(cuadro.imagenes)[0] : cuadro.imagen
    }`;

    const img = await loadImage(imgUrl);
    const imgProps = pdf.getImageProperties(img);
    const imgWidth = 90;
    const imgHeight = (imgProps.height * imgWidth) / imgProps.width;
    const imgX = (pdf.internal.pageSize.getWidth() - imgWidth) / 2;

    pdf.addImage(img, 'JPEG', imgX, y, imgWidth, imgHeight);
    y += imgHeight + 12; // 🟢 Mayor espacio entre imagen y texto

    // Información textual
    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'normal');

    const lines = [
      `Título: ${cuadro.titulo}`,
      `Autor: ${cuadro.autor}`,
      `Estilo: ${cuadro.estilo}`,
      `Ubicación: ${cuadro.ubicacion}`,
      `Precio: ${cuadro.precio} €`,
    ];

    lines.forEach((line) => {
      const split = pdf.splitTextToSize(line, contentWidth);
      pdf.text(split, margin, y);
      y += split.length * 7;
    });

    // Descripción
    if (cuadro.descripcion) {
      y += 5;
      pdf.setFont('helvetica', 'bold');
      pdf.text('Descripción:', margin, y);
      y += 7;

      pdf.setFont('helvetica', 'normal');
const descLines = pdf.splitTextToSize(cuadro.descripcion, contentWidth);

descLines.forEach((line) => {
  if (y + 7 > pageHeight - margin) {
    pdf.addPage();
    y = margin;
  }
  pdf.text(line, margin, y);
  y += 7;
});

    }
  }
  // Página de resumen
  pdf.addPage();
  let yResumen = 30;
  const totalPrecio = cuadrosFiltrados.reduce(
    (acc, cuadro) => acc + parseFloat(cuadro.precio || 0),
    0
  );

  const fecha = new Date().toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(16);
  pdf.text('Resumen del Catálogo', margin, yResumen);
  yResumen += 15;

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(12);
  pdf.text(`Número total de cuadros: ${cuadrosFiltrados.length}`, margin, yResumen);
  yResumen += 10;
  pdf.text(`Valor total estimado: ${totalPrecio.toFixed(2)} €`, margin, yResumen);
  yResumen += 10;
  pdf.text(`Fecha de exportación: ${fecha}`, margin, yResumen);
  yResumen += 20;

  pdf.setFont('helvetica', 'italic');
  pdf.text('_________________________________', margin, yResumen);
  yResumen += 8;
  pdf.text('Firma', margin, yResumen);

  pdf.save('catalogo_detallado.pdf');
};

function loadImage(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.src = url;
  });
}


  useEffect(() => {
    const fetchCuadros = async () => {
      try {
        const res = await axios.get('http://localhost:4000/api/cuadros', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setCuadros(res.data);
      } catch (err) {
        console.error('Error al obtener cuadros:', err);
      }
    };

    fetchCuadros();
  }, [token]);

  const filtrarCuadros = () => {
    return cuadros.filter(c => {
      return (
        (!filtroAutor || c.autor?.toLowerCase().includes(filtroAutor.toLowerCase())) &&
        (!filtroPrecio || c.precio <= parseFloat(filtroPrecio)) &&
        (!filtroEstilo || c.estilo === filtroEstilo) &&
        (!filtroUbicacion || c.ubicacion?.toLowerCase().includes(filtroUbicacion.toLowerCase()))

      );
    });
  };

const cuadrosFiltrados = filtrarCuadros();
const totalFiltrado = cuadrosFiltrados.reduce((acc, c) => acc + parseFloat(c.precio), 0);
  return (
    <div>
      <h2 className="text-xl font-bold mb-4 text-center">Catálogo de Cuadros</h2>

      {/* Filtros */}
     <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
  <div className="flex flex-wrap gap-4">
    <input
      type="text"
      placeholder="Filtrar por autor"
      value={filtroAutor}
      onChange={(e) => setFiltroAutor(e.target.value)}
      className="p-2 border rounded"
    />
    <input
      type="number"
      placeholder="Precio máximo"
      value={filtroPrecio}
      onChange={(e) => setFiltroPrecio(e.target.value)}
      className="p-2 border rounded"
    />
    <select
      value={filtroEstilo}
      onChange={(e) => setFiltroEstilo(e.target.value)}
      className="p-2 border rounded"
    >
      <option value="">Todos los estilos</option>
      {estilos.map(est => (
        <option key={est} value={est}>{est}</option>
      ))}
    </select>
    <input
  type="text"
  placeholder="Ubicación"
  value={filtroUbicacion}
  onChange={(e) => setFiltroUbicacion(e.target.value)}
  className="p-2 border rounded"
/>

  </div>

  <div className="text-lg font-semibold">
    Total: {totalFiltrado.toFixed(2)} €
  </div>
</div>

<div className="flex justify-end mb-4">
  <button
    onClick={exportarCatalogoDetalladoPDF}
    className="bg-purple-600 text-white px-4 py-2 rounded"
  >
    Exportar catálogo detallado (PDF)
  </button>
</div>


      {/* Cuadrícula */}
      {/* Total */}


      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {cuadrosFiltrados.map(cuadro => (
          <div
            key={cuadro.id}
            className="bg-white shadow rounded overflow-hidden cursor-pointer hover:shadow-lg transition"
            onClick={() => setCuadroSeleccionado(cuadro)}
          >
            <img
  src={`http://localhost:4000/uploads/${
    cuadro.imagenes ? JSON.parse(cuadro.imagenes)[0] : cuadro.imagen
  }`}
  alt={cuadro.titulo}
  className="w-full h-40 object-cover"
/>
            <div className="p-2">
              <h3 className="font-bold text-sm">{cuadro.titulo}</h3>
              <p className="text-xs text-gray-600">{cuadro.autor}</p>
              <p className="text-xs text-gray-500">{cuadro.ubicacion}</p>
              <p className="text-sm font-semibold mt-1">{cuadro.precio} €</p>
            </div>
          </div>
        ))}
      </div>

      {/* Detalle del cuadro */}
{cuadroSeleccionado && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded max-w-md relative max-h-[90vh] overflow-y-auto">

      <button
        className="absolute top-2 right-2 text-xl"
        onClick={() => setCuadroSeleccionado(null)}
      >
        &times;
      </button>
     <div className="flex gap-2 overflow-x-auto mb-4">
  {(cuadroSeleccionado.imagenes
    ? JSON.parse(cuadroSeleccionado.imagenes)
    : [cuadroSeleccionado.imagen]
  ).map((img, i) => (
    <img
      key={i}
      src={`http://localhost:4000/uploads/${img}`}
      alt={`imagen-${i}`}
      className="w-32 h-32 object-cover rounded"
    />
  ))}
</div>

      <h3 className="text-xl font-bold mb-2">{cuadroSeleccionado.titulo}</h3>
      <p><strong>Autor:</strong> {cuadroSeleccionado.autor}</p>
      <p><strong>Estilo:</strong> {cuadroSeleccionado.estilo}</p>
      <p><strong>Ubicación:</strong> {cuadroSeleccionado.ubicacion}</p>
      <p><strong>Precio:</strong> {cuadroSeleccionado.precio} €</p>
      <div className="mt-3 max-h-60 overflow-y-auto text-sm leading-relaxed">
  <p>
    <strong>Descripción:</strong>{' '}
    {cuadroSeleccionado.descripcion}
  </p>
</div>


      <button
        onClick={() => setModoEdicion(true)}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Editar
      </button>
      <button
  onClick={async () => {
    if (confirm('¿Estás seguro de que deseas eliminar este cuadro?')) {
      try {
        await axios.delete(`http://localhost:4000/api/cuadros/${cuadroSeleccionado.id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const res = await axios.get('http://localhost:4000/api/cuadros', {
          headers: { Authorization: `Bearer ${token}` },
        });

        setCuadros(res.data);
        setCuadroSeleccionado(null);
      } catch (err) {
        console.error('Error al eliminar el cuadro:', err);
      }
    }
  }}
  className="mt-2 bg-red-600 text-white px-4 py-2 rounded"
>
  Eliminar
</button>

    </div>
  </div>
)}

{modoEdicion && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded max-w-md relative w-full sm:w-3/4 md:w-2/3">
      <button
        className="absolute top-2 right-2 text-xl"
        onClick={() => setModoEdicion(false)}
      >
        &times;
      </button>

      <h2 className="text-xl font-bold mb-4">Editar Cuadro</h2>

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          try {
            await axios.put(`http://localhost:4000/api/cuadros/${cuadroSeleccionado.id}`, {
              titulo: cuadroSeleccionado.titulo,
              autor: cuadroSeleccionado.autor,
              estilo: cuadroSeleccionado.estilo,
              ubicacion: cuadroSeleccionado.ubicacion,
              precio: cuadroSeleccionado.precio,
            }, {
              headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
              },
            });

            const res = await axios.get('http://localhost:4000/api/cuadros', {
              headers: { Authorization: `Bearer ${token}` },
            });
            setCuadros(res.data);
            setModoEdicion(false);
            setCuadroSeleccionado(null);
          } catch (err) {
            console.error('Error al actualizar:', err);
          }
        }}
        className="space-y-3"
      >
        <label className="block">
          Título:
          <input
            type="text"
            value={cuadroSeleccionado.titulo}
            onChange={(e) =>
              setCuadroSeleccionado({ ...cuadroSeleccionado, titulo: e.target.value })
            }
            className="w-full border p-2 rounded"
          />
        </label>

        <label className="block">
          Autor:
          <input
            type="text"
            value={cuadroSeleccionado.autor}
            onChange={(e) =>
              setCuadroSeleccionado({ ...cuadroSeleccionado, autor: e.target.value })
            }
            className="w-full border p-2 rounded"
          />
        </label>

        <label className="block">
          Estilo:
          <select
            value={cuadroSeleccionado.estilo}
            onChange={(e) =>
              setCuadroSeleccionado({ ...cuadroSeleccionado, estilo: e.target.value })
            }
            className="w-full border p-2 rounded"
          >
            {estilos.map((est) => (
              <option key={est} value={est}>
                {est}
              </option>
            ))}
          </select>
        </label>
<label className="block">
  Ubicación:
  <input
    type="text"
    value={cuadroSeleccionado.ubicacion}
    onChange={(e) =>
      setCuadroSeleccionado({ ...cuadroSeleccionado, ubicacion: e.target.value })
    }
    className="w-full border p-2 rounded"
  />
</label>

        <label className="block">
          Precio (€):
          <input
            type="number"
            value={cuadroSeleccionado.precio}
            onChange={(e) =>
              setCuadroSeleccionado({ ...cuadroSeleccionado, precio: e.target.value })
            }
            className="w-full border p-2 rounded"
          />
        </label>

        <button
          type="submit"
          className="bg-green-600 text-white w-full py-2 rounded"
        >
          Guardar Cambios
        </button>
      </form>
    </div>
  </div>
)}


    </div>
  );
}

export default CatalogoGrid;

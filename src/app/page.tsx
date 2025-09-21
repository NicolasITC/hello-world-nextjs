"use client";

import { useEffect, useState } from "react";

interface Producto {
  id: number;
  nombre: string;
  precio: number;
}

export default function ProductosPage() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState<number | string>("");

  const API_URL = "http://localhost:3000/productos";

  // Obtener productos al cargar
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setProductos(data));
  }, []);

  // Crear producto
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nuevo = { nombre, precio: Number(precio) };

    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevo),
    });

    const data = await res.json();
    setProductos([...productos, data]);
    setNombre("");
    setPrecio("");
  };

  // Eliminar producto
  const handleDelete = async (id: number) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      setProductos(productos.filter((p) => p.id !== id));
    } catch (err) {
      console.error("Error al eliminar producto:", err);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-8 border border-gray-300 rounded-xl shadow-xl">
      <h1 className="text-2xl font-bold mb-6">Gestión de Productos</h1>

      {/* Formulario */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 mb-6 border-b pb-6"
      >
        <input
          type="text"
          placeholder="Nombre del producto"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="p-2 border rounded-md focus:ring focus:ring-blue-300"
          required
        />

        <input
          type="number"
          placeholder="Precio"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
          className="p-2 border rounded-md focus:ring focus:ring-blue-300"
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 hover:cursor-pointer"
        >
          Agregar Producto
        </button>
      </form>

      {/* Lista */}
      <ul className="space-y-2">
        {productos.map((p) => (
          <li
            key={p.id}
            className="p-2 border rounded-md flex justify-between items-center"
          >
            <span>
              {p.nombre} - ${p.precio}
            </span>
            <button
              onClick={() => handleDelete(p.id)}
              className="text-red-600 font-bold px-2 py-1 hover:bg-red-100 rounded hover:cursor-pointer"
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
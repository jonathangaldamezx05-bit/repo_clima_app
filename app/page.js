"use client";

import { useState } from "react";

export default function Home() {
  // Estado para guardar lo que escribe el usuario
  const [ciudad, setCiudad] = useState("");
  // Estado para guardar la respuesta del clima
  const [clima, setClima] = useState(null);
  // Estado para guardar mensajes de error
  const [error, setError] = useState("");

  const buscarClima = async () => {
    setError("");
    setClima(null);

    if (!ciudad) {
      setError("Por favor ingresa una ciudad");
      return;
    }

    try {
      const apiKey = process.env.NEXT_PUBLIC_WEATHER_KEY;

      const respuesta = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`
      );

      if (!respuesta.ok) {
        throw new Error("Ciudad no encontrada");
      }

      const data = await respuesta.json();

      const descripcion = data.weather[0].description.toLowerCase();

let icono = "🌤️"; // por defecto

if (descripcion.includes("cielo claro") || descripcion.includes("soleado")) {
  icono = "☀️";
} else if (descripcion.includes("nublado")) {
  icono = "☁️";
} else if (descripcion.includes("lluvia")) {
  icono = "🌧️";
} else if (descripcion.includes("tormenta")) {
  icono = "⛈️";
} else if (descripcion.includes("nieve")) {
  icono = "❄️";
} else if (descripcion.includes("niebla") || descripcion.includes("neblina")) {
  icono = "🌫️";
}

setClima({
  temperatura: data.main.temp,
  humedad: data.main.humidity,
  descripcion,
  icono,
});
    } catch (err) {
      setError("Error: ciudad inválida");
    }
  };

  return (
    <main style={{ padding: 20 }}>
      <h1>Aplicación de Clima</h1>

      {/* Input */}
      <input
        placeholder="Ingresa una ciudad"
        value={ciudad}
        onChange={(e) => setCiudad(e.target.value)}
        data-testid="input-ciudad"
      />

      {/* Botón */}
      <button data-testid="btn-buscar" onClick={buscarClima}>
        Buscar Clima
      </button>

      {/* Error */}
      {error && <p data-testid="mensaje-error">{error}</p>}

      {/* Resultado */}
      {clima && (
  <div data-testid="info-clima" className="clima-card">
    <div className="icono-clima">
      {clima.icono}
    </div>
    <p>Temperatura: {clima.temperatura} °C</p>
    <p>Humedad: {clima.humedad}%</p>
    <p>Descripción: {clima.descripcion}</p>
  </div>
)}
    </main>
  );
}

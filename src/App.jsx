import React from 'react';
import './App.css';

const App = () => {
  return (
    <div className="App">
      {/* Fondo con gradiente y partículas */}
      <div className="fondo">
        <div className="particulas">
          {Array.from({ length: 50 }).map((_, i) => (
            <div 
              key={i} 
              className="particula"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 10 + 5}px`,
                height: `${Math.random() * 10 + 5}px`,
                animationDelay: `${Math.random() * 5}s`,
                background: `rgba(255, ${Math.random() * 200 + 55}, ${Math.random() * 200 + 55}, 0.3)`
              }}
            />
          ))}
        </div>
      </div>

      {/* Flores grandes y hermosas */}
      <div className="flores-contenedor">
        {/* Flor 1 - Gran Flor Central */}
        <div className="flor-grande flor-1">
          <div className="petalos-grandes">
            {Array.from({ length: 12 }).map((_, i) => (
              <div 
                key={i} 
                className="petalo-grande"
                style={{ 
                  transform: `rotate(${i * 30}deg)`,
                  animationDelay: `${i * 0.1}s`
                }}
              />
            ))}
          </div>
          <div className="centro-dorado">
            <div className="centro-detalle"></div>
          </div>
          <div className="brillo-flor"></div>
        </div>

        {/* Flor 2 - Flor Rosada */}
        <div className="flor-mediana flor-2">
          <div className="petalos-rosados">
            {Array.from({ length: 8 }).map((_, i) => (
              <div 
                key={i} 
                className="petalo-rosado"
                style={{ 
                  transform: `rotate(${i * 45}deg)`,
                  animationDelay: `${i * 0.15}s`
                }}
              />
            ))}
          </div>
          <div className="centro-rosado"></div>
        </div>

        {/* Flor 3 - Flor Azul */}
        <div className="flor-mediana flor-3">
          <div className="petalos-azules">
            {Array.from({ length: 10 }).map((_, i) => (
              <div 
                key={i} 
                className="petalo-azul"
                style={{ 
                  transform: `rotate(${i * 36}deg)`,
                  animationDelay: `${i * 0.12}s`
                }}
              />
            ))}
          </div>
          <div className="centro-azul"></div>
        </div>

        {/* Flor 4 - Flor Morada */}
        <div className="flor-pequena flor-4">
          <div className="petalos-morados">
            {Array.from({ length: 6 }).map((_, i) => (
              <div 
                key={i} 
                className="petalo-morado"
                style={{ transform: `rotate(${i * 60}deg)` }}
              />
            ))}
          </div>
          <div className="centro-morado"></div>
        </div>

        {/* Flor 5 - Flor Amarilla */}
        <div className="flor-pequena flor-5">
          <div className="petalos-amarillos">
            {Array.from({ length: 8 }).map((_, i) => (
              <div 
                key={i} 
                className="petalo-amarillo"
                style={{ transform: `rotate(${i * 45}deg)` }}
              />
            ))}
          </div>
          <div className="centro-amarillo"></div>
        </div>

        {/* Flores flotantes pequeñas */}
        {Array.from({ length: 15 }).map((_, i) => (
          <div 
            key={`flotante-${i}`}
            className="flor-flotante"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${Math.random() * 10 + 10}s`
            }}
          >
            <div className="flor-flotante-interior"></div>
          </div>
        ))}

        {/* Líneas decorativas */}
        <div className="linea-decorativa linea-1"></div>
        <div className="linea-decorativa linea-2"></div>
        <div className="linea-decorativa linea-3"></div>
      </div>

      {/* Título sutil */}
      <div className="titulo-contenedor">
        <h1 className="titulo-principal">Flores Para la chica de mis sueños, mi roncona :v</h1>
        {/* <p className="subtitulo">Belleza en cada pétalo</p> */}
      </div>
    </div>
  );
};

export default App;
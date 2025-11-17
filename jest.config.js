module.exports = {
  testEnvironment: "jest-environment-jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],

  // ⬇️ Muy importante para que Jest soporte JSX / ES6
  transform: {
    "^.+\\.(js|jsx)$": "babel-jest",
  },

  moduleNameMapper: {
    // Para manejar CSS/imagenes que Next entiende pero Jest no
    "\\.(css|less|sass|scss)$": "identity-obj-proxy",
  },

  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
  collectCoverage: true, // Habilita la recopilación de cobertura
  collectCoverageFrom: [
    "pages/*/.{js,jsx,ts,tsx}", // Asegúrate de incluir tus archivos de la carpeta "pages" o donde sea que tengas tus componentes
    "!pages/_app.js", // Excluye archivos que no quieres incluir en la cobertura
    "!pages/_document.js",
  ],
  coverageDirectory: "coverage", // Directorio donde se guardará el reporte de cobertura
  coverageReporters: ["html", "text", "lcov"], // Tipos de reporte que se generarán
};

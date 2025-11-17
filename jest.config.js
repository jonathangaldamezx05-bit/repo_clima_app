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
};

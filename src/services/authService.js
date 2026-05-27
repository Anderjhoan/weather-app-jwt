export const loginRequest = (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === "admin@prueba.com" && password === "123456") {
        resolve({
          success: true,
          token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoiYWRtaW4ifQ.simulated_signature",
          user: { email: "admin@prueba.com", role: "Tester" }
        });
      } else {
        reject("Credenciales incorrectas. Usa admin@prueba.com y 123456");
      }
    }, 1000); // Simula 1 segundo de retraso de red
  });
};
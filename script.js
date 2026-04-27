// Mensaje de bienvenida
alert("Bienvenido a Rock Universe 🎸");

// Cambiar texto al hacer clic
const btn = document.getElementById("btn");
const mensaje = document.getElementById("mensaje");

btn.addEventListener("click", () => {
    mensaje.textContent = "🔥 El rock está más vivo que nunca 🔥";
});
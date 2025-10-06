// ======= VARIABLES =======
const togglePassword = document.querySelector("#togglePassword");

// ======= MOSTRAR / OCULTAR CONTRASEÑA =======
if (togglePassword) {
    togglePassword.addEventListener("click", function () {
        const passwordField = document.querySelector("#password");
        const type = passwordField.getAttribute("type") === "password" ? "text" : "password";
        passwordField.setAttribute("type", type);
        this.classList.toggle("fa-eye-slash");
    });
}

// ======= FUNCIONES =======
function mostrarBienvenida(usuario) {
    const welcomeMessage = document.getElementById("bienvenido");
    if (welcomeMessage) {
        welcomeMessage.innerText = `Bienvenido, ${usuario}`;
    }
}

function cerrarSesion() {
    localStorage.removeItem("usuario");
    window.location.href = "login.html";
}

// ======= CHEQUEO AL CARGAR =======
document.addEventListener("DOMContentLoaded", function () {
    const usuario = localStorage.getItem("usuario");
    const logoutBtn = document.getElementById("logoutBtn");
    const loginForm = document.getElementById("loginForm");

    // Si estamos en index.html y no hay usuario → volver a login
    if (!usuario && window.location.pathname.includes("index.html")) {
        window.location.href = "login.html";
    }

    // Mostrar bienvenida si usuario existe
    if (usuario) {
        mostrarBienvenida(usuario);
        if (logoutBtn) logoutBtn.classList.remove("d-none");
    }

    // ======= BOTÓN CERRAR SESIÓN =======
    if (logoutBtn) {
        logoutBtn.addEventListener("click", cerrarSesion);
    }

    // ======= FORMULARIO LOGIN =======
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const usuarioInput = document.getElementById("username").value.trim();
            const passwordInput = document.getElementById("password").value.trim();

            if (usuarioInput && passwordInput) {
                localStorage.setItem("usuario", usuarioInput);
                window.location.href = "index.html";
            } else {
                alert("Por favor completa usuario y contraseña");
            }
        });
    }
});

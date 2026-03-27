document.addEventListener("DOMContentLoaded", () => {

    // --- Funciones de almacenamiento ---
    const obtenerUsuarios = () => JSON.parse(localStorage.getItem("usuarios")) || [];
    const guardarUsuarios = (usuarios) => localStorage.setItem("usuarios", JSON.stringify(usuarios));
    const setSesion = (email) => localStorage.setItem("usuario-email", email);
    const getSesion = () => localStorage.getItem("usuario-email");
    const cerrarSesion = () => {
        localStorage.removeItem("usuario-email");
        window.location.href = "index.html";
    };

    const path = window.location.pathname;

    // --- LOGIN ---
    if (path.includes("index.html") || path === "/") {
        document.getElementById("loginform")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value.trim();
            const error = document.getElementById("error");

            const usuario = obtenerUsuarios().find(u => u.email === email && u.password === password);

            if (usuario) {
                setSesion(email);
                window.location.href = "bienvenida.html";
            } else {
                error.innerHTML = "Email o contraseña incorrectos";
            }
        });
    }

    // --- REGISTRO ---
    if (path.includes("registro.html")) {
        document.getElementById("registroform")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const nombre = document.getElementById("nombre").value.trim();
            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value.trim();

            if (!nombre || !email || !password) {
                return alert("Todos los campos son obligatorios");
            }

            let usuarios = obtenerUsuarios();
            if (usuarios.some(u => u.email === email)) {
                return alert("El email ya está registrado");
            }

            usuarios.push({ nombre, email, password });
            guardarUsuarios(usuarios);
            setSesion(email);

            alert("Registro exitoso");
            e.target.reset();
            window.location.href = "index.html";
        });
    }

    // --- BIENVENIDA ---
    if (path.includes("bienvenida.html")) {
        const email = getSesion();
        if (!email) {
            return window.location.href = "index.html";
        }
        const usuario = obtenerUsuarios().find(u => u.email === email);
        if (usuario) {
            document.getElementById("nombre-usuario").textContent = usuario.nombre;
        }
        document.getElementById("logout").addEventListener("click", cerrarSesion);
    }

    // --- FORMULARIO SEMANA 7 (index.html) ---
    if (path.includes("index.html") || path === "/") {
        const form = document.getElementById("formulario");
        const tabla = document.getElementById("tabla")?.querySelector("tbody");

        form?.addEventListener("submit", function (e) {
            e.preventDefault();

            const nombre = document.getElementById("nombre").value.trim();
            const correo = document.getElementById("correo").value.trim();
            const mensaje = document.getElementById("mensaje").value.trim();

            if (!nombre || !correo) return alert("Nombre y correo son obligatorios");

            const fila = document.createElement("tr");
            fila.innerHTML = `
                <td>${nombre}</td>
                <td>${correo}</td>
                <td>${mensaje}</td>
                <td><button type="button" onclick="editar(this)">Editar</button></td>
            `;

            tabla.appendChild(fila);
            form.reset();
        });
    }
});

// --- Función EDITAR global ---
function editar(boton) {
    const fila = boton.parentNode.parentNode;

    const nombre = fila.children[0].textContent;
    const correo = fila.children[1].textContent;
    const mensaje = fila.children[2].textContent;

    document.getElementById("nombre").value = nombre;
    document.getElementById("correo").value = correo;
    document.getElementById("mensaje").value = mensaje;

    fila.remove();
}
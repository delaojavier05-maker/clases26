document.addEventListener("DOMContentLoaded", () =>{

    const obtenerUsuario = () => JSON.parse(localStorage.getItem("usuarios"))||[];
    const guardarUsuario = (usuario) => localStorage.setItem("usuarios", JSON.stringify(usuario));
    const getSesion = (email) => localStorage.setItem("usuario-email", email);
    const getSesion = () => localStorage.getItem ("usuario-email");
    const cerrarSesion = () => {
        localStorage.removeItem("usuario-email");
        window.location.href = "index.html";
    } ;

    const patch = window.location.pathname;

    if (patch.includes("index.html")) || patch === "/" {
        document.getElementById("loginform")?.addEventListener("submit", (e) => 
            {
                e.preventDefault();
                const email = document.getElementById("email").value.trim();
                const password = document.getElementById("password").value.trim();
                const error = document.getElementById("error");

                const usuario = obtenerUsuarios().find (u => u.email === email && u.password === password);

                if (usuario) {
                    setSesion (email);
                    window.location.href = "bienvenida.html";
                } else {
                    error.innerHTML = "Email o contraseña incorrectos";
                }
                
                
    });

    }
    if (patch.includes("registro.html")){
        document.getElementById("registroform")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const nombre = document.getElementById("nombre").value.trim();
            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value.trim();

            if (!nombre || !email || !password) {
                return alert("Todos los campos son obligatorios");
            }

            let usuarios = obtenerUsuarios();
            if (usuarios.some(u => u.email === email_)){
                return alert ("El email ya está registrado");
            }

            usuarios.push({nombre, email, password});
            guardarUsuario(usuarios);
            setSesion(email);

            alert("Registro exitoso");e.target.reset();

            window.location.href = "index.html";
            

});
    }
}
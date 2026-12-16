// Completa solo los canales que María quiera publicar.
const contacto = {
    correo: "",
    redes: { Instagram: "", Behance: "", LinkedIn: "" }
};

document.querySelector("#anio").textContent = new Date().getFullYear();

const correo = contacto.correo.trim();
if (correo) {
    const enlace = document.querySelector("#correo");
    const copiar = document.querySelector("#copiar");
    const aviso = document.querySelector("#aviso");
    enlace.href = "mailto:" + correo;
    enlace.textContent = correo + " ↗";
    document.querySelector("#escribir").hidden = false;

    copiar.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(correo);
            aviso.textContent = "¡Correo copiado!";
        } catch {
            aviso.textContent = "Copia la dirección manualmente: " + correo;
        }
    });
}

const redes = document.querySelector("#redes");
for (const [nombre, url] of Object.entries(contacto.redes)) {
    if (!url.startsWith("https://")) continue;
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.textContent = nombre + " ↗";
    redes.append(enlace);
}

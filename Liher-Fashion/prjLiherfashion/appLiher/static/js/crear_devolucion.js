document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("formCrearDevolucion");
    const contenedorItems = document.getElementById("contenedor-items");
    const btnAgregarItem = document.getElementById("btnAgregarItem");

    let indiceItem = 0;

    // ---------------------------------------------------------
    // AGREGAR ITEM DINÁMICO
    // ---------------------------------------------------------
    btnAgregarItem.addEventListener("click", () => {
        indiceItem++;

        const itemHTML = `
            <div class="item-devolucion" data-index="${indiceItem}" style="margin-bottom:15px; padding:10px; border:1px solid #ddd; border-radius:6px;">
                
                <label>Producto (ID)</label>
                <input type="number" class="input-producto" placeholder="ID producto" required>

                <label>Variante (ID)</label>
                <input type="number" class="input-variante" placeholder="ID variante" required>

                <label>Cantidad</label>
                <input type="number" class="input-cantidad" value="1" min="1" required>

                <button type="button" class="btnEliminarItem" style="margin-top:5px;background:#e74c3c;color:white;padding:4px 8px;border:none;border-radius:4px;cursor:pointer;">
                    Eliminar
                </button>
            </div>
        `;

        contenedorItems.insertAdjacentHTML("beforeend", itemHTML);
    });


    // ---------------------------------------------------------
    // ELIMINAR ITEM DE LA LISTA
    // ---------------------------------------------------------
    contenedorItems.addEventListener("click", (e) => {
        if (e.target.classList.contains("btnEliminarItem")) {
            e.target.parentElement.remove();
        }
    });


    // ---------------------------------------------------------
    // ENVIAR FORMULARIO
    // ---------------------------------------------------------
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const pedido = document.getElementById("pedido").value.trim();
        const usuario = document.getElementById("usuario").value.trim();
        const motivo = document.getElementById("motivo").value.trim();

        // Validaciones
        if (!pedido || !usuario || !motivo) {
            alert("Debes completar todos los campos obligatorios.");
            return;
        }

        const items = [];

        document.querySelectorAll(".item-devolucion").forEach(item => {
            const producto = item.querySelector(".input-producto").value;
            const variante = item.querySelector(".input-variante").value;
            const cantidad = item.querySelector(".input-cantidad").value;

            items.push({
                producto: parseInt(producto),
                variante: parseInt(variante),
                cantidad: parseInt(cantidad)
            });
        });

        if (items.length === 0) {
            alert("Debe agregar al menos un item en la devolución.");
            return;
        }

        // Construimos JSON para enviar al backend
        const payload = {
            pedido: parseInt(pedido),
            usuario: parseInt(usuario),
            motivo: motivo,
            items: items
        };

        try {

            const response = await fetch("/paneladmin/devoluciones/crear/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRFToken": getCSRFToken()
                },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (!data.success) {
                alert("❌ Error: " + data.message);
                return;
            }

            alert("Devolución creada correctamente.");
            window.location.href = "/paneladmin/devoluciones/";

        } catch (error) {
            console.error("Error:", error);
            alert("Ocurrió un error al enviar la información.");
        }
    });
});


// ---------------------------------------------------------
// FUNCIÓN PARA OBTENER EL CSRF
// ---------------------------------------------------------
function getCSRFToken() {
    const name = "csrftoken";
    const cookies = document.cookie.split(";");

    for (let cookie of cookies) {
        cookie = cookie.trim();
        if (cookie.startsWith(name + "=")) {
            return decodeURIComponent(cookie.substring(name.length + 1));
        }
    }
    return null;
}

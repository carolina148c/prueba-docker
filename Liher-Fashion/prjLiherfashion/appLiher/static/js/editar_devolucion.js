document.addEventListener("DOMContentLoaded", () => {
    const btnGuardar = document.getElementById("btnGuardar");
    const btnAgregarItem = document.getElementById("btnAgregarItem");
    const contenedorItems = document.getElementById("contenedor-items");

    const devolucionId = document.getElementById("iddevolucion").value;

    // =====================================================
    // GUARDAR CAMBIOS
    // =====================================================
    btnGuardar.addEventListener("click", async () => {
        const estado = document.getElementById("estado").value;
        const motivo = document.getElementById("motivo").value.trim();

        if (!motivo) {
            alert("El motivo no puede estar vacío.");
            return;
        }

        // Capturar items
        const items = [];
        let errorEnCampos = false;

        document.querySelectorAll(".item-devolucion").forEach(item => {
            const iditem = item.dataset.iditem;
            const eliminado = item.dataset.eliminado === "true";

            const cantidad = parseInt(item.querySelector(".input-cantidad").value);
            const producto = parseInt(item.querySelector(".input-producto").value);
            const variante = parseInt(item.querySelector(".input-variante").value);

            if (!eliminado) {
                if (!producto || !variante || !cantidad || cantidad <= 0) {
                    errorEnCampos = true;
                }
            }

            items.push({
                iditem,
                cantidad,
                producto,
                variante,
                eliminado
            });
        });

        if (errorEnCampos) {
            alert("Todos los items deben tener producto, variante y cantidad válida.");
            return;
        }

        const payload = { estado, motivo, items };

        try {
            const response = await fetch(`/PanelAdmin-Devoluciones/${devolucionId}/editar/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRFToken": getCSRFToken()
                },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (data.success) {
                alert("Cambios guardados correctamente.");
                window.location.href = "/PanelAdmin-Devoluciones/";
            } else {
                alert("Error: " + data.message);
            }

        } catch (error) {
            console.error(error);
            alert("Error al guardar los cambios.");
        }
    });

    // =====================================================
    // AGREGAR ITEM
    // =====================================================
    btnAgregarItem.addEventListener("click", () => {
        const newItemHTML = `
            <div class="item-devolucion" data-iditem="nuevo" style="margin-bottom:15px;padding:10px;border:1px solid #ddd;border-radius:6px;">
                
                <label>Producto (ID)</label>
                <input type="number" class="input-producto" placeholder="ID producto">

                <label>Variante (ID)</label>
                <input type="number" class="input-variante" placeholder="ID variante">

                <label>Cantidad</label>
                <input type="number" class="input-cantidad" value="1" min="1">

                <button type="button" class="btnEliminarItem" style="margin-top:5px;background:#e74c3c;color:white;padding:4px 8px;border:none;border-radius:4px;cursor:pointer;">
                    Eliminar
                </button>
            </div>
        `;
        contenedorItems.insertAdjacentHTML("beforeend", newItemHTML);
        actualizarBotonesEliminar();
    });

    // =====================================================
    // ELIMINAR / MARCAR ITEM
    // =====================================================
    function actualizarBotonesEliminar() {
        document.querySelectorAll(".btnEliminarItem").forEach(btn => {
            btn.onclick = () => {
                const item = btn.closest(".item-devolucion");

                // Item nuevo → eliminar del DOM
                if (item.dataset.iditem === "nuevo") {
                    item.remove();
                    return;
                }

                // Item existente → marcar como eliminado
                item.dataset.eliminado = "true";
                item.style.opacity = "0.4";
            };
        });
    }

    actualizarBotonesEliminar();

    // =====================================================
    // CSRF TOKEN
    // =====================================================
    function getCSRFToken() {
        const cookieValue = document.cookie
            .split("; ")
            .find(row => row.startsWith("csrftoken="))
            ?.split("=")[1];
        return cookieValue;
    }
});

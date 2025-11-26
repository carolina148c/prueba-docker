// ==============================
// LISTAR DEVOLUCIONES
// ==============================

document.addEventListener("DOMContentLoaded", () => {

    const btnFiltrar = document.getElementById("btn-apply-filters");
    const btnLimpiar = document.getElementById("btn-clear-filters");

    const searchInput = document.getElementById("searchInput");
    const statusFilter = document.getElementById("statusFilter");
    const clientFilter = document.getElementById("clientFilter");
    const orderFilter = document.getElementById("orderFilter");
    const dateFrom = document.getElementById("dateFrom");
    const dateTo = document.getElementById("dateTo");

    // ======================================
    // 1. Aplicar filtros mediante GET
    // ======================================
    btnFiltrar.addEventListener("click", () => {
        const params = new URLSearchParams();

        if (searchInput.value.trim()) params.append("search", searchInput.value.trim());
        if (statusFilter.value.trim()) params.append("estado", statusFilter.value.trim());
        if (clientFilter.value.trim()) params.append("cliente", clientFilter.value.trim());
        if (orderFilter.value.trim()) params.append("pedido", orderFilter.value.trim());
        if (dateFrom.value.trim()) params.append("desde", dateFrom.value.trim());
        if (dateTo.value.trim()) params.append("hasta", dateTo.value.trim());

        // Recarga la página con los filtros
        window.location.href = "?" + params.toString();
    });

    // ======================================
    // 2. Limpiar filtros
    // ======================================
    btnLimpiar.addEventListener("click", () => {
        searchInput.value = "";
        statusFilter.value = "";
        clientFilter.value = "";
        orderFilter.value = "";
        dateFrom.value = "";
        dateTo.value = "";

        window.location.href = window.location.pathname; // recargar sin parámetros
    });

    // ======================================
    // 3. Filtros por click en tarjetas
    // ======================================
    window.filterByStatus = function (estado) {
        statusFilter.value = estado;
        btnFiltrar.click();
    };

    // ======================================
    // 4. Acciones dinámicas
    // ======================================
    window.viewReturn = function (id) {
        window.location.href = `/admin/devoluciones/detalle/${id}/`;
    };

    window.processReturn = function (id) {
        window.location.href = `/admin/devoluciones/editar/${id}/`;
    };

    window.approveReturn = function (id) {
        if (!confirm(`¿Aprobar devolución #${id}?`)) return;

        // Enviar formulario POST oculto
        enviarAccionPost(`/admin/devoluciones/${id}/aprobar/`);
    };

    window.rejectReturn = function (id) {
        if (!confirm(`¿Rechazar devolución #${id}?`)) return;

        enviarAccionPost(`/admin/devoluciones/${id}/rechazar/`);
    };

    // ======================================
    // 5. Función auxiliar para POST sin API
    // ======================================
    function enviarAccionPost(url) {
        const form = document.createElement("form");
        form.method = "POST";
        form.action = url;

        // Agrega CSRF automáticamente
        const csrfToken = obtenerCSRF();
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = "csrfmiddlewaretoken";
        input.value = csrfToken;

        form.appendChild(input);
        document.body.appendChild(form);
        form.submit();
    }

    // Obtener token CSRF desde cookies
    function obtenerCSRF() {
        let cookieValue = null;
        const name = "csrftoken";

        if (document.cookie && document.cookie !== "") {
            const cookies = document.cookie.split(";");

            for (let cookie of cookies) {
                cookie = cookie.trim();

                if (cookie.startsWith(name + "=")) {
                    cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                    break;
                }
            }
        }

        return cookieValue;
    }

});

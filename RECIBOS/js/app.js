document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("fechaTexto")) iniciarNuevo();
  if (document.getElementById("lista")) cargarHistorial();
});

function iniciarNuevo() {
  const hoy = new Date();

  const fecha = hoy.toLocaleDateString("es-MX", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const numero = hoy.getFullYear() + String(hoy.getMonth() + 1).padStart(2, "0");

  document.getElementById("fechaTexto").innerText = fecha;
  document.getElementById("numeroTexto").innerText = numero;

  sessionStorage.setItem("fecha", fecha);
  sessionStorage.setItem("numero", numero);

  const editIndex = sessionStorage.getItem("editarIndex");
  if (editIndex !== null) {
    const recibos = JSON.parse(localStorage.getItem("recibos"));
    const r = recibos[editIndex];

    document.getElementById("fechaTexto").innerText = r.fecha;
    document.getElementById("numeroTexto").innerText = r.numero;

    recibi.value = r.recibi;
    concepto.value = r.concepto;
    cantidad.value = r.raw;
    cantidadLetra.innerText = r.letras;
    recibido.value = r.recibido;
    pago.value = r.pago;
    notas.value = r.notas;

    sessionStorage.setItem("fecha", r.fecha);
    sessionStorage.setItem("numero", r.numero);
  }
}

function formatearCantidad() {
  let valor = cantidad.value.replace(/[^0-9]/g, "");
  if (!valor) return;

  const num = parseInt(valor);
  cantidad.value = `$${num.toLocaleString("es-MX")}.00 M.N.`;
  cantidadLetra.innerText = numeroALetras(num);
}

function guardarRecibo() {
  const recibos = JSON.parse(localStorage.getItem("recibos")) || [];

  const recibo = {
    fecha: sessionStorage.getItem("fecha"),
    numero: sessionStorage.getItem("numero"),
    recibi: recibi.value,
    concepto: concepto.value,
    cantidad: cantidad.value,
    raw: cantidad.value.replace(/[^0-9]/g, ""),
    letras: cantidadLetra.innerText,
    recibido: recibido.value,
    pago: pago.value,
    notas: notas.value
  };

  const editIndex = sessionStorage.getItem("editarIndex");
  if (editIndex !== null) {
    recibos[editIndex] = recibo;
    sessionStorage.removeItem("editarIndex");
  } else {
    recibos.push(recibo);
  }

  localStorage.setItem("recibos", JSON.stringify(recibos));
  alert("Recibo guardado correctamente");
  location.reload();
}

function cargarHistorial() {
  const lista = document.getElementById("lista");
  const recibos = JSON.parse(localStorage.getItem("recibos")) || [];
  lista.innerHTML = "";

  recibos.forEach((r, i) => {
    lista.innerHTML += `
      <tr>
        <td>${r.numero}</td>
        <td>${r.fecha}</td>
        <td>${r.recibi}</td>
        <td>${r.cantidad}</td>
        <td>
          <button onclick="editarRecibo(${i})">✏️</button>
          <button onclick="verPDF(${i})">📄</button>
          <button onclick="eliminarRecibo(${i})">🗑️</button>
        </td>
      </tr>`;
  });
}

function editarRecibo(i) {
  sessionStorage.setItem("editarIndex", i);
  location.href = "nuevo.html";
}

function verPDF(i) {
  localStorage.setItem("pdfIndex", i);
  location.href = "pdf.html";
}

function eliminarRecibo(i) {
  if (!confirm("¿Eliminar recibo?")) return;
  const recibos = JSON.parse(localStorage.getItem("recibos"));
  recibos.splice(i, 1);
  localStorage.setItem("recibos", JSON.stringify(recibos));
  cargarHistorial();
}
function generarPDFDesdeNuevo() {
  const recibo = {
    fecha: sessionStorage.getItem("fecha"),
    numero: sessionStorage.getItem("numero"),
    recibi: recibi.value,
    concepto: concepto.value,
    cantidad: cantidad.value,
    letras: cantidadLetra.innerText,
    recibido: recibido.value,
    pago: pago.value,
    notas: notas.value
  };

  localStorage.setItem("pdfTemp", JSON.stringify(recibo));
  location.href = "pdf.html";
}

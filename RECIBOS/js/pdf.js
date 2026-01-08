window.onload = () => {
  let recibo;

  const temp = localStorage.getItem("pdfTemp");
  if (temp) {
    recibo = JSON.parse(temp);
    localStorage.removeItem("pdfTemp");
  } else {
    const i = localStorage.getItem("pdfIndex");
    const recibos = JSON.parse(localStorage.getItem("recibos"));
    recibo = recibos[i];
  }

  document.querySelectorAll(".fecha").forEach(e => e.innerText = recibo.fecha);
  document.querySelectorAll(".numero").forEach(e => e.innerText = recibo.numero);
  document.querySelectorAll(".recibi").forEach(e => e.innerText = recibo.recibi);
  document.querySelectorAll(".concepto").forEach(e => e.innerText = recibo.concepto);
  document.querySelectorAll(".cantidad").forEach(e => e.innerText = recibo.cantidad);
  document.querySelectorAll(".letras").forEach(e => e.innerText = recibo.letras);
  document.querySelectorAll(".recibido").forEach(e => e.innerText = recibo.recibido);
  document.querySelectorAll(".pago").forEach(e => e.innerText = recibo.pago);
  document.querySelectorAll(".notas").forEach(e => e.innerText = recibo.notas);

  window.print();
};

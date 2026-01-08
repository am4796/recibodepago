function numeroALetras(num) {
  num = parseInt(num);
  if (isNaN(num)) return "";

  const unidades = [
    "", "UNO", "DOS", "TRES", "CUATRO", "CINCO",
    "SEIS", "SIETE", "OCHO", "NUEVE"
  ];

  const decenas = [
    "", "DIEZ", "VEINTE", "TREINTA", "CUARENTA",
    "CINCUENTA", "SESENTA", "SETENTA", "OCHENTA", "NOVENTA"
  ];

  const especiales = [
    "DIEZ", "ONCE", "DOCE", "TRECE", "CATORCE",
    "QUINCE", "DIECISÉIS", "DIECISIETE", "DIECIOCHO", "DIECINUEVE"
  ];

  function convertir(n) {
    if (n < 10) return unidades[n];
    if (n < 20) return especiales[n - 10];
    if (n < 100)
      return decenas[Math.floor(n / 10)] +
        (n % 10 ? " Y " + unidades[n % 10] : "");
    if (n < 1000)
      return (n === 100 ? "CIEN" : unidades[Math.floor(n / 100)] + "CIENTOS") +
        (n % 100 ? " " + convertir(n % 100) : "");
    if (n < 1000000)
      return convertir(Math.floor(n / 1000)) + " MIL" +
        (n % 1000 ? " " + convertir(n % 1000) : "");
    return "";
  }

  return convertir(num) + " PESOS M.N.";
}

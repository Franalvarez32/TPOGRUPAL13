$(document).ready(function () {

  $(".contacto-form").submit(function (e) {
    e.preventDefault();

    let nombre = $("#nombre").val().trim();
    let email = $("#email").val().trim();
    let mensaje = $("#mensaje").val().trim();

    if (nombre === "" || email === "" || mensaje === "") {
      alert("Por favor completá todos los campos obligatorios.");
      return;
    }

    $("#confirmacion").fadeIn();

    this.reset();

    setTimeout(function () {
      $("#confirmacion").fadeOut();
    }, 2000);
  });

});


$(document).ready(function () {

  if (localStorage.getItem("modoOscuro") === "true") {
    $("body").addClass("dark-mode");
  }

  $("#modoOscuro").click(function () {
    $("body").toggleClass("dark-mode");

    if ($("body").hasClass("dark-mode")) {
      localStorage.setItem("modoOscuro", "true");
    } else {
      localStorage.setItem("modoOscuro", "false");
    }
  });

});


$(document).ready(function () {

  $("#btn-sliddy").click(function () {

    const PRECIO_CINQUE = 28000;
    const PRECIO_MONACO = 28000;
    const PRECIO_WESTERN = 25000;
    const PRECIO_HOODIE_MARRON = 45000;
    const PRECIO_HOODIE_NEGRO = 45000;

    let qCinque = parseInt($("#sliddy-cinque").val(), 10) || 0;
    let qMonaco = parseInt($("#sliddy-monaco").val(), 10) || 0;
    let qWestern = parseInt($("#sliddy-western").val(), 10) || 0;
    let qHoodieMarron = parseInt($("#sliddy-hoodie-marron").val(), 10) || 0;
    let qHoodieNegro = parseInt($("#sliddy-hoodie-negro").val(), 10) || 0;

    let totalPrendas = qCinque + qMonaco + qWestern + qHoodieMarron + qHoodieNegro;

    if (totalPrendas === 0) {
      alert("Ingresá al menos una prenda para calcular la promo de Sliddy.");
      return;
    }

    // Total sin promo
    let totalSinPromo =
      qCinque * PRECIO_CINQUE +
      qMonaco * PRECIO_MONACO +
      qWestern * PRECIO_WESTERN +
      qHoodieMarron * PRECIO_HOODIE_MARRON +
      qHoodieNegro * PRECIO_HOODIE_NEGRO;

    // 2x1 por producto: pagás la mitad (redondeando hacia arriba si es impar)
    function pagarCon2x1(cantidad, precioUnitario) {
      let unidadesAPagar = Math.ceil(cantidad / 2);
      return unidadesAPagar * precioUnitario;
    }

    let totalConPromo =
      pagarCon2x1(qCinque, PRECIO_CINQUE) +
      pagarCon2x1(qMonaco, PRECIO_MONACO) +
      pagarCon2x1(qWestern, PRECIO_WESTERN) +
      pagarCon2x1(qHoodieMarron, PRECIO_HOODIE_MARRON) +
      pagarCon2x1(qHoodieNegro, PRECIO_HOODIE_NEGRO);

    let ahorro = totalSinPromo - totalConPromo;

    $("#resultado-sliddy").text(
      "Total sin promo: $" + totalSinPromo.toLocaleString("es-AR") +
      ". Con 2x1 pagás $" + totalConPromo.toLocaleString("es-AR") +
      ". Ahorrás $" + ahorro.toLocaleString("es-AR") + "."
    );
  });



  $("#btn-nordica").click(function () {

    const PRECIO_MANTA = 32000;
    const PRECIO_ALMOHADON = 18000;
    const PRECIO_TOALLA = 12000;

    let qManta = parseInt($("#nordica-manta").val(), 10) || 0;
    let qAlmohadon = parseInt($("#nordica-almohadon").val(), 10) || 0;
    let qToalla = parseInt($("#nordica-toalla").val(), 10) || 0;

    let totalItems = qManta + qAlmohadon + qToalla;

    if (totalItems === 0) {
      alert("Ingresá al menos un producto para calcular la promo de Nórdica Deco.");
      return;
    }

    let subtotal =
      qManta * PRECIO_MANTA +
      qAlmohadon * PRECIO_ALMOHADON +
      qToalla * PRECIO_TOALLA;

    let totalConPromo = subtotal;
    let descuento = 0;

    if (subtotal > 75000) {
      descuento = subtotal * 0.25;
      totalConPromo = subtotal - descuento;
    }

    let mensaje =
      "Subtotal: $" + subtotal.toLocaleString("es-AR") + ". ";

    if (descuento > 0) {
      mensaje +=
        "Aplicamos 25% off (compras mayores a $75.000). Descuento: $" +
        descuento.toLocaleString("es-AR") +
        ". Total con promo: $" +
        totalConPromo.toLocaleString("es-AR") +
        ".";
    } else {
      mensaje +=
        "Como el total no supera los $75.000, no se aplica el 25% off. Total a pagar: $" +
        totalConPromo.toLocaleString("es-AR") +
        ".";
    }

    $("#resultado-nordica").text(mensaje);
  });


  $("#btn-bikes").click(function () {

    const PRECIO_URBANA = 430000;
    const PRECIO_MTB = 520000;

    let qUrbana = parseInt($("#bikes-urbana").val(), 10) || 0;
    let qMtb = parseInt($("#bikes-mtb").val(), 10) || 0;

    let totalBicis = qUrbana + qMtb;

    if (totalBicis === 0) {
      alert("Ingresá al menos una bici para calcular la promo de LR Bikes.");
      return;
    }

    let total =
      qUrbana * PRECIO_URBANA +
      qMtb * PRECIO_MTB;

    let paresGuantes = totalBicis;

    $("#resultado-bikes").text(
      "Total a pagar por las bicis: $" + total.toLocaleString("es-AR") +
      ". Además te llevás " + paresGuantes +
      " par(es) de guantes de regalo."
    );
  });


  $("#btn-magnolia").click(function () {

    const PRECIO_RAMO = 30000;

    let qRamos = parseInt($("#magnolia-ramos").val(), 10) || 0;

    if (qRamos === 0) {
      alert("Ingresá cuántos ramos querés para calcular la promo de Casa Magnolia.");
      return;
    }

    let totalSinPromo = qRamos * PRECIO_RAMO;

    let ramosAPagar = Math.ceil(qRamos / 2);
    let totalConPromo = ramosAPagar * PRECIO_RAMO;

    let ahorro = totalSinPromo - totalConPromo;

    $("#resultado-magnolia").text(
      "Sin promo pagarías $" + totalSinPromo.toLocaleString("es-AR") +
      ". Con el 2x1 pagás solo " + ramosAPagar + " ramo(s): $" +
      totalConPromo.toLocaleString("es-AR") +
      ". Ahorrás $" + ahorro.toLocaleString("es-AR") + "."
    );
  });

});
/* Barra del estudio bíblico de los jueves por Zoom.
   CADA SEMANA solo se cambian estas tres líneas: */
var ESTUDIO = {
  fecha: "2026-12-03",                       // jueves del estudio (AAAA-MM-DD)
  invitado: "Wendel Montalvo",               // hermano que dirige el estudio
  imagen: "/img/estudio/invitacion.jpg?v=2026-12-03"      // invitación de Canva (JPG)
};

(function () {
  if (location.pathname.indexOf("/zoom") === 0) return;
  var en = (document.documentElement.lang || "").indexOf("en") === 0;

  // Hora de Bogotá (UTC-5, sin horario de verano)
  var b = new Date(Date.now() - 5 * 3600 * 1000);
  var hoy = Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), b.getUTCDate());
  var hora = b.getUTCHours();
  var dia = 86400000;

  // Próximo jueves (hoy, si es jueves antes de las 9 p.m.)
  var falta = (4 - b.getUTCDay() + 7) % 7;
  if (falta === 0 && hora >= 21) falta = 7;
  var jueves = hoy + falta * dia;
  var esHoy = falta === 0;

  var p = ESTUDIO.fecha.split("-");
  var conf = Date.UTC(+p[0], +p[1] - 1, +p[2]);
  var vigente = conf === jueves; // la invitación es de este jueves
  var invitado = vigente ? ESTUDIO.invitado : "";

  var cuando = en ? (esHoy ? "Tonight" : "This Thursday") : (esHoy ? "Esta noche" : "Este jueves");
  var texto = en
    ? "Bible study on Zoom, 7:00 p.m. (Bogotá, in Spanish)" + (invitado ? "<span class=\"estudio-guest\"> · with brother " + invitado + "</span>" : "")
    : "Estudio bíblico por Zoom, 7:00 p.m." + (invitado ? "<span class=\"estudio-guest\"> · con el hermano " + invitado + "</span>" : "");

  var bar = document.createElement("div");
  bar.className = "estudio-bar";
  bar.innerHTML =
    '<a class="estudio-link" href="/zoom/"><span class="estudio-dot" aria-hidden="true"></span>' +
    "<strong>" + cuando + "</strong><span class=\"estudio-txt\">" + texto + "</span>" +
    '<span class="estudio-more">' + (vigente ? (en ? "See invitation" : "Ver invitación") : (en ? "Join" : "Entrar")) + " →</span></a>";

  function insertar() {
    var header = document.querySelector("header.top");
    if (!header) return;
    header.parentNode.insertBefore(bar, header);

    if (!vigente || !ESTUDIO.imagen) return;
    // Si la imagen existe, el clic abre la invitación; si no, va directo a /zoom
    var img = new Image();
    img.onload = function () {
      var link = bar.querySelector(".estudio-link");
      link.addEventListener("click", function (e) {
        if (!window.HTMLDialogElement) return;
        e.preventDefault();
        abrir(img.src);
      });
    };
    img.src = ESTUDIO.imagen;
  }

  function abrir(src) {
    var d = document.getElementById("estudio-dialog");
    if (!d) {
      d = document.createElement("dialog");
      d.id = "estudio-dialog";
      d.className = "estudio-dialog";
      d.innerHTML =
        '<button class="estudio-close" type="button" aria-label="' + (en ? "Close" : "Cerrar") + '">×</button>' +
        '<img src="' + src + '" alt="' + (en ? "Invitation to the Thursday Bible study on Zoom" : "Invitación al estudio bíblico del jueves por Zoom") + '">' +
        '<a class="btn btn-gold estudio-go" href="/zoom/">' + (en ? "Join the Zoom meeting" : "Entrar a la reunión de Zoom") + "</a>";
      document.body.appendChild(d);
      d.querySelector(".estudio-close").addEventListener("click", function () { d.close(); });
      d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
    }
    d.showModal();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", insertar);
  else insertar();
})();

/* Barra de avisos: estudio de los jueves (sale miércoles y jueves)
   y reuniones del domingo (sale sábado y domingo).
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

  var dow = b.getUTCDay(); // 0 domingo … 6 sábado

  // Transmisión en vivo por YouTube (jueves desde el 10 dic, domingo desde el 13 dic 2026)
  var enVivo = hoy >= Date.UTC(2026, 11, 9);

  // ── Domingo: la barra sale el sábado y el domingo hasta las 12:30 p.m.
  if (dow === 6 || (dow === 0 && (hora < 12 || (hora === 12 && b.getUTCMinutes() < 30)))) {
    var manana = dow === 6;
    var dBar = document.createElement("div");
    dBar.className = "estudio-bar";
    dBar.innerHTML =
      '<a class="estudio-link" href="' + (en ? "/en/visit.html" : "/visitenos.html") + '"><span class="estudio-dot" aria-hidden="true"></span>' +
      "<strong>" + (en ? (manana ? "Tomorrow, Sunday" : "Today") : (manana ? "Mañana domingo" : "Hoy domingo")) + "</strong>" +
      '<span class="estudio-txt">' + (en
        ? "Bible study 9:30 a.m. · Worship 10:30 a.m.<span class=\"estudio-guest\"> · " + (enVivo ? "Also live on YouTube" : "English captions on your phone") + "</span>"
        : "Estudio bíblico 9:30 a.m. · Adoración 10:30 a.m.<span class=\"estudio-guest\"> · " + (enVivo ? "También en vivo por YouTube" : "Hotel La Fontana") + "</span>") + "</span>" +
      '<span class="estudio-more">' + (en ? "Plan your visit" : "Cómo llegar") + " →</span></a>";
    var poner = function () {
      var h = document.querySelector("header.top");
      if (h) h.parentNode.insertBefore(dBar, h);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", poner);
    else poner();
    return;
  }

  // ── Jueves: la barra sale solo el miércoles y el jueves hasta las 9 p.m.
  if (!(dow === 3 || (dow === 4 && hora < 21))) return;
  var esHoy = dow === 4;
  var jueves = hoy + (esHoy ? 0 : dia);

  var p = ESTUDIO.fecha.split("-");
  var conf = Date.UTC(+p[0], +p[1] - 1, +p[2]);
  var vigente = conf === jueves; // la invitación es de este jueves
  var invitado = vigente ? ESTUDIO.invitado : "";

  var cuando = en ? (esHoy ? "Tonight" : "Tomorrow, Thursday") : (esHoy ? "Esta noche" : "Mañana jueves");
  var texto = en
    ? "Bible study on Zoom" + (enVivo ? " and YouTube" : "") + ", 7:00 p.m. (Bogotá, in Spanish)" + (invitado ? "<span class=\"estudio-guest\"> · with brother " + invitado + "</span>" : "")
    : "Estudio bíblico por Zoom" + (enVivo ? " y en vivo por YouTube" : "") + ", 7:00 p.m." + (invitado ? "<span class=\"estudio-guest\"> · con el hermano " + invitado + "</span>" : "");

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

let otevrenaLekce = "html-html";
let zobrazujeVideo = false;

// Po kliknuti na lekci schovame tu starou a ukazeme novou
function zobrazLekci(id) {
  document.getElementById("predmet-hlavni").className = "predmet-hlavni zobrazena-lekce";
  document.getElementById(otevrenaLekce).style.display = "none";
  document.getElementById(id).style.display = "block";
  otevrenaLekce = id;

  // Ke kazde lekci je v HTML schovany jeji kod a vysledek
  // Tady je jen presuneme do praveho sloupce
  document.getElementById("modry-kod").innerHTML = document.getElementById(id + "-kod").innerHTML;
  document.getElementById("modry-vystup").innerHTML = document.getElementById(id + "-vystup").innerHTML;
  document.getElementById("odkaz-nahled").href = "nahled.html#" + id;

  if (zobrazujeVideo) {
    ukazVideo();
  } else {
    ukazAnimaci();
  }
}

function ukazAnimaci() {
  zobrazujeVideo = false;
  document.getElementById("animace").style.display = "block";
  document.getElementById("video-misto").style.display = "none";
  document.getElementById("tlacitko-ukazka").className = "male-tlacitko zvolene";
  document.getElementById("tlacitko-video").className = "male-tlacitko";
}

function ukazVideo() {
  zobrazujeVideo = true;
  document.getElementById("animace").style.display = "none";
  document.getElementById("video-misto").style.display = "block";
  document.getElementById("tlacitko-ukazka").className = "male-tlacitko";
  document.getElementById("tlacitko-video").className = "male-tlacitko zvolene";

  // Odkazy na videa jsou v souboru videa.js
  let odkaz = videa[otevrenaLekce];
  if (odkaz == "") {
    document.getElementById("chybi-video").style.display = "block";
    document.getElementById("video-frame").style.display = "none";
  } else {
    document.getElementById("chybi-video").style.display = "none";
    document.getElementById("video-frame").src = odkaz;
    document.getElementById("video-frame").style.display = "block";
  }
}

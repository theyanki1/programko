function spocitej() {
  let prvni = document.getElementById("prvni").value;
  let druhe = document.getElementById("druhe").value;

  if (prvni == "" || druhe == "") {
    document.getElementById("vysledek").textContent = "Zadej obě čísla.";
    return;
  }

  let soucet = Number(prvni) + Number(druhe);
  document.getElementById("vysledek").textContent = "Součet je " + soucet + ".";
}

function zeptatSe() {
  let jmeno = prompt("Jak se jmenuješ?");
  if (jmeno == null || jmeno == "") {
    return;
  }
  document.getElementById("odpoved").textContent = "Ahoj, " + jmeno + "!";
}

function zmenText() {
  document.getElementById("ukazka").innerHTML = "<strong>Ahoj světe!</strong>";
}

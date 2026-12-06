function prepnoutMenu() {
  let menu = document.getElementById("horni-menu");

  if (menu.style.display == "block") {
    menu.style.display = "none";
  } else {
    menu.style.display = "block";
  }
}

function prepnoutLekce(id) {
  let lekce = document.getElementById(id);

  if (lekce.style.display == "block") {
    lekce.style.display = "none";
  } else {
    lekce.style.display = "block";
  }
}

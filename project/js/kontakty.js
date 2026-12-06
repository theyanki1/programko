// Kliknuti na Discord nebo Teams zkopiruje jmeno do schranky
function kopirovatKontakt(jmeno) {
  if (!navigator.clipboard) {
    alert("Zkopírujte ručně: " + jmeno);
    return;
  }

  // then spusti prvni cast kdyz se kopirovani podari
  // Druha cast ukaze chybu kdyz kopirovani neprojde
  navigator.clipboard.writeText(jmeno).then(
    function () {
      alert("Zkopírováno: " + jmeno);
    },
    function () {
      alert("Kopírování se nepodařilo. Jméno: " + jmeno);
    }
  );
}

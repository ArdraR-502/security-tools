// JavaScript - Interactive functionality

// Paste each site's link between the quotes below.
var LINKS = {
  phishing: "https://pixel-perfect-pagecraft-615.lovable.app",
  password: "https://ardrar-502.github.io/password-strength-checker/",
  firewall: "https://lovable.dev/projects/635b1d35-0990-47b1-84fe-f1cee9abe06b",
  encryption: "https://fathymasana.github.io/Cyber_Sheild-vismayam-/"
};
var toast = document.getElementById("toast"), timer;
document.querySelectorAll(".card").forEach(function(card){
  var url = LINKS[card.dataset.key];
  if (url) { card.href = url; }
  else {
    card.addEventListener("click", function(e){
      e.preventDefault();
      toast.classList.add("show");
      clearTimeout(timer);
      timer = setTimeout(function(){ toast.classList.remove("show"); }, 1600);
    });
  }
});

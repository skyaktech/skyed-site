const shot = document.getElementById("shot");
const slider = document.getElementById("split");

function split() {
  shot.style.setProperty("--split", slider.value + "%");
  slider.setAttribute("aria-valuetext", Math.round(slider.value) + "% dark");
}

slider.hidden = false;
slider.addEventListener("input", split);
split(); // The browser may restore an earlier position on reload.

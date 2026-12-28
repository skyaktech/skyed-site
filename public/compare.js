// The slider is for the keyboard and screen readers. Mouse and touch move it here, because
// the slider of iOS Safari doesn't let the page scroll when a swipe starts on its thumb.
const shot = document.getElementById("shot");
const slider = document.getElementById("split");
let offset = 0; // From the pointer to the handle, in percent.

function split() {
  shot.style.setProperty("--split", slider.value + "%");
  slider.setAttribute("aria-valuetext", Math.round(slider.value) + "% dark");
}

function at(event) {
  const { left, width } = shot.getBoundingClientRect();
  return ((event.clientX - left) / width) * 100;
}

function move(event) {
  slider.value = at(event) + offset; // The slider keeps it between 0 and 100.
  split();
}

slider.hidden = false;
slider.addEventListener("input", split);
split(); // The browser may restore an earlier position on reload.

// The handle jumps to the mouse, but moves along with a finger from where it is. So it stays there when a swipe scrolls the page.
shot.addEventListener("pointerdown", (event) => {
  if (!event.isPrimary || event.button !== 0) return;
  offset = event.pointerType === "touch" ? slider.valueAsNumber - at(event) : 0;
  shot.setPointerCapture(event.pointerId);
  move(event);
});
shot.addEventListener("pointermove", (event) => {
  if (shot.hasPointerCapture(event.pointerId)) move(event);
});
// A tap brings the handle to the finger.
shot.addEventListener("click", (event) => {
  offset = 0;
  move(event);
});
// As with a visible slider, the arrow keys work after a click, and dragging selects no text.
shot.addEventListener("mousedown", (event) => {
  event.preventDefault();
  slider.focus({ preventScroll: true, focusVisible: false });
});

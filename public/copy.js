const button = document.getElementById("copy");
const command = document.getElementById("brew");

if (navigator.clipboard) {
  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(command.textContent);
      button.textContent = "Copied";
    } catch {
      getSelection().selectAllChildren(command);
      button.textContent = "Press ⌘C";
    }
    setTimeout(() => (button.textContent = "Copy"), 2000);
  });
}

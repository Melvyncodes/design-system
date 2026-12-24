import { specimen } from "./signals.mjs";

const controls = document.querySelector("#controls");
function render() {
  const selection = new FormData(controls);
  const html = specimen(selection.get("stage"), selection.get("format"));
  document.querySelector("#preview").innerHTML = html;
  document.querySelector("#source").textContent =
    '<link rel="stylesheet" href="./kit.css">\n\n' + html;
}
controls.addEventListener("change", render);
render();

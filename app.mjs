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

const copyCode=document.createElement('button');
copyCode.id='copy-code';
copyCode.type='button';
copyCode.textContent='Copy markup';
const sourceCode=document.querySelector('#source');
sourceCode.closest('pre').after(copyCode);
copyCode.onclick=async()=>{
 const text=sourceCode.textContent;
 try{
  await navigator.clipboard.writeText(text);
  if(text===sourceCode.textContent)copyCode.textContent='Copied';
 }catch{
  const range=document.createRange();
  range.selectNodeContents(sourceCode);
  const selection=window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
  copyCode.textContent='Selected · use Copy';
 }
};
controls.addEventListener('change',()=>{copyCode.textContent='Copy markup';});

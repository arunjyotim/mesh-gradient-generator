const meshPreview = document.getElementById("mesh-preview");
const nodesList = document.getElementById("nodes-list");
const blurRange = document.getElementById("blur-range");
const cssOutput = document.getElementById("css-output");  
const addNodeBtn = document.getElementById("add-node-btn");
const randomizeBtn = document.getElementById("randomize-btn");
const exportBtn = document.getElementById("export-btn");
let nodes = [
  { color: "#4f46e5", x: 20, y: 30, size: 60 },
  { color: "#06b6d4", x: 80, y: 20, size: 50 },
  { color: "#ec4899", x: 50, y: 70, size: 70 },  
  { color: "#f59e0b", x: 30, y: 80, size: 55 }
];
function renderNodes() {
  nodesList.innerHTML = "";
  nodes.forEach((node, index) => {
    const row = document.createElement("div");
    row.className = "node-row";  
    const colorInput = document.createElement("input");
    colorInput.type = "color";
    colorInput.value = node.color;
    colorInput.addEventListener("input", (e) => {
      nodes[index].color = e.target.value;
      updateMesh();
    });  
    const xInput = document.createElement("input");
    xInput.type = "range";
    xInput.min = "0";
    xInput.max = "100";
    xInput.value = node.x;
    xInput.addEventListener("input", (e) => {
      nodes[index].x = parseInt(e.target.value, 10);  
      updateMesh();
    });
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "X";
    deleteBtn.disabled = nodes.length <= 2;
    deleteBtn.addEventListener("click", () => {  
      if (nodes.length > 2) {
        nodes.splice(index, 1);
        renderNodes();
        updateMesh();
      }
    });
    row.appendChild(colorInput);  
    row.appendChild(xInput);
    row.appendChild(deleteBtn);
    nodesList.appendChild(row);
  });
}
function updateMesh() {
  meshPreview.innerHTML = "";  
  const blurVal = blurRange.value;
  nodes.forEach((node) => {
    const blob = document.createElement("div");
    blob.className = "mesh-blob";
    blob.style.backgroundColor = node.color;
    blob.style.width = node.size + "%";
    blob.style.height = node.size + "%";  
    blob.style.left = node.x + "%";
    blob.style.top = node.y + "%";
    blob.style.filter = `blur(${blurVal}px)`;
    meshPreview.appendChild(blob);
  });
  generateCSS(blurVal);
}  
function generateCSS(blurVal) {
  let css = `background-color: ${nodes[0].color};\n`;
  css += `position: relative;\noverflow: hidden;\n/* Blobs */\n`;
  nodes.forEach((node) => {
    css += `/* color: ${node.color}, pos: ${node.x}%, ${node.y}% */\n`;
  });
  cssOutput.value = css;  
}
function randomizeNodes() {
  nodes.forEach((node) => {
    node.color = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    node.x = Math.floor(Math.random() * 80);
    node.y = Math.floor(Math.random() * 80);
  });  
  renderNodes();
  updateMesh();
}
addNodeBtn.addEventListener("click", () => {
  nodes.push({
    color: '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0'),
    x: Math.floor(Math.random() * 80),  
    y: Math.floor(Math.random() * 80),
    size: 55
  });
  renderNodes();
  updateMesh();
});
blurRange.addEventListener("input", () => {  
  updateMesh();
});
randomizeBtn.addEventListener("click", () => {
  randomizeNodes();
});
exportBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(cssOutput.value);  
  exportBtn.textContent = "Copied";
  setTimeout(() => {
    exportBtn.textContent = "Export CSS";
  }, 1200);
});
renderNodes();
updateMesh();  



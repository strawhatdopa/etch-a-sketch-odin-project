const gridParent = document.querySelector("#gridParent");
const gridSize = 256;

for (let i = 0; i < gridSize; i++) {
    const grid = document.createElement("div");
    grid.id = "etchGrid";
    gridParent.appendChild(grid);
    grid.textContent = "Hello";
}


const gridParent = document.querySelector("#gridParent");
const gridSize = 256;
let grid;


for (let i = 0; i < gridSize; i++) {
    grid = document.createElement("div");
    grid.classList.add("etchGrid");
    gridParent.appendChild(grid);
}

const everyGrid = document.querySelectorAll(".etchGrid");


everyGrid.forEach((grid) => {

    grid.addEventListener("mouseenter", (event) => {
    grid.style.backgroundColor = "#3B1C32";
    setTimeout(() => {
        grid.style.backgroundColor = "";
    }, 2000);
});

});


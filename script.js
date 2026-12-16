const gridParent = document.querySelector("#gridParent");
const gridSize = document.querySelector("#gridSize");
let gridDefaultSize = 256;
let grid;



for (let i = 0; i < gridDefaultSize; i++) {
    grid = document.createElement("div");
    grid.classList.add("allGrid");
    gridParent.appendChild(grid);
}

let allGrid = document.querySelectorAll(".allGrid");

allGrid.forEach((grid) => {
    grid.style.width = "6.25%";
    grid.style.height = "6.25%";
});


gridSize.addEventListener("mousedown", gridMaker);

allGrid.forEach((grid) => {

    let opacityValue = 1;

    const randomBetween = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
    const r = randomBetween(0, 255);
    const g = randomBetween(0, 255);
    const b = randomBetween(0, 255);
    const rgb = `rgb(${r},${g},${b})`;

    grid.addEventListener("mouseenter", () => {

        if (opacityValue === 10) {
            return;
        }
        
        grid.style.backgroundColor = rgb;
        grid.style.opacity = `0.${opacityValue}`;
        opacityValue++;
    });
});


function textParser(text) {

    if (text.includes("x") === false) {
        return alert("Entered an invalid input, you must type NumberxNumber");
    }

    let textArray = text.split("x");

    let conditionNumber = 0;

    textArray = textArray.map(Number);

    if (textArray[0] != textArray.at(-1)) {
        console.log(textArray);
        conditionNumber++;
        alert("Two different numbers are not allowed");
    }
    
    if (textArray.includes('')) {
        conditionNumber++;
        alert("Too many x's");
    }

    if (textArray[0] > 100 && textArray.at(-1) > 100) {
        conditionNumber++;
        alert("Cannot be bigger than 100x100")
    }

    if (conditionNumber > 0) {
        return false;
    }

    return textArray;
}

function gridParser(number) {

    let x = number[0] * number[1]

    return x;

}

function boxSizeParser(number) {
    let result = 100 / number[0] 
    return result;
}



function gridMaker() {

    let gridQuestion = prompt("Enter your desired grid size \n\nMinimum size is 16x16 \nMaximum size is 100x100", 16);
    
    let answer = textParser(gridQuestion);

    if (answer === false) {
        return alert("Click the button again and enter a valid input")
    }

    let totalGrid = gridParser(answer);
 
    while (gridParent.firstChild) {
        gridParent.removeChild(gridParent.firstChild);
    }

    
    for (let i = 0; i < totalGrid; i++) {
        grid = document.createElement("div");
        grid.classList.add("allGrid");
        gridParent.appendChild(grid);
    }

    allGrid = document.querySelectorAll(".allGrid");

    let percentageNum = boxSizeParser(answer);

    allGrid.forEach((grid) => {
        grid.style.width = `${percentageNum}%`;
        grid.style.height = `${percentageNum}%`;
    });


    allGrid.forEach((grid) => {

        let opacityValue = 1;

        const randomBetween = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
        const r = randomBetween(0, 255);
        const g = randomBetween(0, 255);
        const b = randomBetween(0, 255);
        const rgb = `rgb(${r},${g},${b})`;

        grid.addEventListener("mouseenter", () => {

            if (opacityValue === 10) {
                return;
            }

            grid.style.backgroundColor = rgb;
            grid.style.opacity = `0.${opacityValue}`;
            opacityValue++;
        });
    });

    reset.addEventListener("mousedown", () => {
        allGrid.forEach((grid) => {
            grid.style.backgroundColor = "#1A1A1D";
            grid.style.opacity = "1";
            opacityValue = 1;
        });
    });


}

const reset = document.querySelector("#reset");


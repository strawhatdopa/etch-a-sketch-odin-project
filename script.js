const gridParent = document.querySelector("#gridParent");
const gridSize = document.querySelector("#gridSize");
let gridDefaultSize = 256;
let grid;


for (let i = 0; i < gridDefaultSize; i++) {
    grid = document.createElement("div");
    grid.classList.add("allGrid");
    grid.textContent = "Hello";
    gridParent.appendChild(grid);
}


gridSize.addEventListener("mousedown", gridMaker);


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
        grid.textContent = "Hello";
        gridParent.appendChild(grid);
    }
    
    
    /*
    Gets a number from the eventlistener

    Parses through the answer (filters out non-answers or strings or what-have-you)\

    Probably a switch case statement since there's going to be a lot

    Remove all of the DIV children of gridParent

    Uses the number to go through a for loop

    Which makes the necessary boxes

    For loop ends

    Function ends

    */
    


}

gridSize.addEventListener("mouseclick", gridMaker);



/* I'm in the etch-a-sketch
It should already have the default size for the grid which is 16x16
Then if I need to change it it has a button called "Grid Size"

when I click that button

I get a prompt to enter a size not smaller than 16x16 or larger than 100x100

*/


/*=====================================
 ELEMENTS
======================================*/

const display = document.getElementById("display");
const historyList = document.getElementById("historyList");

/*=====================================
 APPEND VALUE
======================================*/

function append(value){

    const operators = ['+','-','*','/','%'];

    const lastChar = display.value.slice(-1);

    if(operators.includes(lastChar) && operators.includes(value)){

        display.value =
        display.value.slice(0,-1) + value;

        return;

    }

    display.value += value;

}

/*=====================================
 CLEAR DISPLAY
======================================*/

function clearDisplay(){

    display.value = "";

}

/*=====================================
 DELETE LAST
======================================*/

function deleteLast(){

    display.value = display.value.slice(0,-1);

}

/*=====================================
 SQUARE ROOT
======================================*/

function squareRoot(){

    if(display.value==="") return;

    display.value =
    Math.sqrt(Number(display.value));

}

/*=====================================
 SQUARE
======================================*/

function square(){

    if(display.value==="") return;

    display.value =
    Math.pow(Number(display.value),2);

}

/*=====================================
 RECIPROCAL
======================================*/

function reciprocal(){

    if(display.value==="") return;

    if(Number(display.value)===0){

        display.value="Error";

        return;

    }

    display.value =
    1/Number(display.value);

}

/*=====================================
 CALCULATE
======================================*/

function calculate(){

    if(display.value==="") return;

    try{

        let expression = display.value;

        expression = expression
        .replace(/÷/g,"/")
        .replace(/×/g,"*");

        const result = eval(expression);

        addHistory(display.value + " = " + result);

        display.value = result;

    }

    catch{

        display.value = "Error";

    }

}
/*=====================================
 HISTORY
======================================*/

function addHistory(item){

    if(historyList.querySelector(".empty-history")){

        historyList.innerHTML = "";

    }

    const div = document.createElement("div");

    div.textContent = item;

    historyList.prepend(div);

}

/*=====================================
 CLEAR HISTORY
======================================*/

function clearHistory(){

    historyList.innerHTML =
    '<p class="empty-history">No calculations yet...</p>';

}

/*=====================================
 THEME TOGGLE
======================================*/

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function(){

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){

        themeBtn.innerHTML = "☀️";

    }

    else{

        themeBtn.innerHTML = "🌙";

    }

});

/*=====================================
 LIVE CLOCK
======================================*/

function updateClock(){

    const now = new Date();

    const time = now.toLocaleTimeString("en-IN",{

        hour:"2-digit",

        minute:"2-digit",

        second:"2-digit",

        hour12:true

    });

    document.getElementById("clock").innerHTML = time;

}

updateClock();

setInterval(updateClock,1000);
/*=====================================
 KEYBOARD SUPPORT
======================================*/

document.addEventListener("keydown", function (e) {

    const key = e.key;

    // Numbers
    if (!isNaN(key)) {

        append(key);

    }

    // Decimal
    else if (key === ".") {

        append(".");

    }

    // Operators
    else if (key === "+") {

        append("+");

    }

    else if (key === "-") {

        append("-");

    }

    else if (key === "*") {

        append("*");

    }

    else if (key === "/") {

        append("/");

    }

    else if (key === "%") {

        append("%");

    }

    // Calculate
    else if (key === "Enter") {

        e.preventDefault();

        calculate();

    }

    // Delete Last Character
    else if (key === "Backspace") {

        deleteLast();

    }

    // Clear Display
    else if (key === "Escape" || key === "Delete") {

        clearDisplay();

    }

});

/*=====================================
 PREVENT INVALID RESULT
======================================*/

window.addEventListener("error", function () {

    display.value = "Error";

});

/*=====================================
 AUTO FOCUS
======================================*/

window.onload = function () {

    display.focus();

};

/*=====================================
 END OF SCRIPT
======================================*/
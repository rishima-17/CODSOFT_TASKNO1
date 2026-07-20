/*==========================
    ELEMENTS
===========================*/

const display = document.getElementById("display");
const historyList = document.getElementById("historyList");
const themeBtn = document.getElementById("themeBtn");
const clock = document.getElementById("clock");

/*==========================
    LIVE CLOCK
===========================*/

function updateClock() {

    const now = new Date();

    clock.innerHTML = now.toLocaleTimeString([],{
        hour:"2-digit",
        minute:"2-digit",
        second:"2-digit"
    });

}

setInterval(updateClock,1000);

updateClock();

/*==========================
    DISPLAY FUNCTIONS
===========================*/

function append(value){

    display.value += value;

}

function clearDisplay(){

    display.value="";

}

function deleteLast(){

    display.value = display.value.slice(0,-1);

}

/*==========================
    SPECIAL FUNCTIONS
===========================*/

function percentage(){

    if(display.value==="") return;

    display.value = parseFloat(display.value)/100;

}

function square(){

    if(display.value==="") return;

    display.value =
    Math.pow(parseFloat(display.value),2);

}

function squareRoot(){

    if(display.value==="") return;

    display.value =
    Math.sqrt(parseFloat(display.value));

}

function reciprocal(){

    if(display.value==="") return;

    let number = parseFloat(display.value);

    if(number===0){

        display.value="Error";

        return;

    }

    display.value = 1/number;

}

function toggleSign(){

    if(display.value==="") return;

    display.value =
    parseFloat(display.value)*-1;

}

/*==========================
    HISTORY
===========================*/

function addHistory(text){

    const item=document.createElement("div");

    item.innerHTML=text;

    historyList.prepend(item);

}

function clearHistory(){

    historyList.innerHTML=
    "<p class='empty-history'>No calculations yet...</p>";

}
/*==========================
    CALCULATE
===========================*/

function calculate() {

    if (display.value === "") return;

    try {

        let expression = display.value;
        let result = eval(expression);

        if (!isFinite(result)) {
            throw Error();
        }

        addHistory(`${expression} = ${result}`);

        saveHistory(`${expression} = ${result}`);

        display.value = result;

    }
    catch {

        display.value = "Error";

        setTimeout(() => {

            display.value = "";

        },1500);

    }

}

/*==========================
    THEME TOGGLE
===========================*/

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){

        themeBtn.innerHTML="☀️";

        localStorage.setItem("theme","light");

    }
    else{

        themeBtn.innerHTML="🌙";

        localStorage.setItem("theme","dark");

    }

});

/*==========================
    LOAD THEME
===========================*/

window.addEventListener("load",()=>{

    let savedTheme=localStorage.getItem("theme");

    if(savedTheme==="light"){

        document.body.classList.add("light");

        themeBtn.innerHTML="☀️";

    }

    loadHistory();

});

/*==========================
    LOCAL STORAGE
===========================*/

function saveHistory(text){

    let history =
    JSON.parse(localStorage.getItem("history")) || [];

    history.unshift(text);

    if(history.length>10){

        history.pop();

    }

    localStorage.setItem("history",
    JSON.stringify(history));

}

function loadHistory(){

    let history =
    JSON.parse(localStorage.getItem("history")) || [];

    historyList.innerHTML="";

    if(history.length===0){

        historyList.innerHTML=
        "<p class='empty-history'>No calculations yet...</p>";

        return;

    }

    history.forEach(item=>{

        let div=document.createElement("div");

        div.innerHTML=item;

        historyList.appendChild(div);

    });

}

/*==========================
    CLEAR HISTORY
===========================*/

function clearHistory(){

    historyList.innerHTML=
    "<p class='empty-history'>No calculations yet...</p>";

    localStorage.removeItem("history");

}

/*==========================
    KEYBOARD SUPPORT
===========================*/

document.addEventListener("keydown",(e)=>{

    const key=e.key;

    if((key>="0" && key<="9") ||
        key=="+" ||
        key=="-" ||
        key=="*" ||
        key=="/" ||
        key=="." ){

        display.value+=key;

    }

    else if(key=="Enter"){

        e.preventDefault();

        calculate();

    }

    else if(key=="Backspace"){

        deleteLast();

    }

    else if(key=="Delete" || key=="Escape"){

        clearDisplay();

    }

});

/*==========================
    BUTTON CLICK EFFECT
===========================*/

document.querySelectorAll("button").forEach(btn=>{

    btn.addEventListener("click",()=>{

        btn.style.transform="scale(.9)";

        setTimeout(()=>{

            btn.style.transform="";

        },100);

    });

});
"use strict";

function add() {
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);

    let sum = n1 + n2;
    console.log(sum);
    document.getElementById("output").innerText = 
    "Sum = " + sum;
}
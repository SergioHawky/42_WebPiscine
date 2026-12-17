var form = document.getElementById("form");

form.onsubmit = function (event) {
    event.preventDefault();

    var left = document.getElementById("left").value;
    var right = document.getElementById("right").value;
    var op = document.getElementById("op").value;

    if (!/^[0-9]+$/.test(left) || !/^[0-9]+$/.test(right)) {
        alert("Error :(");
        return;
    }

    var a = parseInt(left);
    var b = parseInt(right);
    var result;

    if ((op == "/" || op == "%") && b == 0) {
        alert("It's over 9000!");
        console.log("It's over 9000!");
        return;
    }

    if (op == "+") result = a + b;
    if (op == "-") result = a - b;
    if (op == "*") result = a * b;
    if (op == "/") result = a / b;
    if (op == "%") result = a % b;

    alert(result);
    console.log(result);
};

setInterval(function () {
    alert("Please, use me...");
}, 30000);

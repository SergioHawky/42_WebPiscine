$("#form").submit(function (event) {
    event.preventDefault();

    var left = $("#left").val();
    var right = $("#right").val();
    var op = $("#op").val();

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
});

setInterval(function () {
    alert("Please, use me...");
}, 30000);

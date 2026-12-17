var colors = ["red", "green", "blue"];
var size = 200;
var color = 0;

function update() {
    $("#balloon").css({
        "width": size + "px",
        "height": size + "px",
        "background-color": colors[color]
    });
}

$("#balloon").click(function () {
    size = size + 10;
    color = (color + 1) % 3;
    if (size > 420) {
        size = 200;
        color = 0;
    }
    update();
});

$("#balloon").mouseleave(function () {
    if (size > 200) {
        size = size - 5;
    }
    color = (color + 2) % 3;
    update();
});

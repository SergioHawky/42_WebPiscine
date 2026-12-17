function saveCookie() {
    var todos = [];
    $("#ft_list").children().each(function () {
        todos.push(encodeURIComponent($(this).text()));
    });
    document.cookie = "todos=" + todos.join("|") + "; max-age=31536000; path=/";
}

function addTodo(text) {
    var div = $("<div></div>").text(text);
    div.click(function () {
        if (confirm("Do you want to remove this to do?")) {
            $(this).remove();
            saveCookie();
        }
    });
    $("#ft_list").prepend(div);
}

function loadCookie() {
    var cookies = document.cookie.split("; ");
    for (var i = 0; i < cookies.length; i++) {
        if (cookies[i].indexOf("todos=") == 0) {
            var value = cookies[i].substring(6);
            if (value == "") {
                return;
            }
            var todos = value.split("|");
            for (var j = todos.length - 1; j >= 0; j--) {
                addTodo(decodeURIComponent(todos[j]));
            }
        }
    }
}

$("#new").click(function () {
    var text = prompt("New TO DO:");
    if (text != null && text.trim() != "") {
        addTodo(text);
        saveCookie();
    }
});

loadCookie();

var list = document.getElementById("ft_list");
var button = document.getElementById("new");

function saveCookie() {
    var todos = [];
    for (var i = 0; i < list.children.length; i++) {
        todos.push(encodeURIComponent(list.children[i].innerText));
    }
    document.cookie = "todos=" + todos.join("|") + "; max-age=31536000; path=/";
}

function addTodo(text) {
    var div = document.createElement("div");
    div.innerText = text;
    div.onclick = function () {
        if (confirm("Do you want to remove this to do?")) {
            list.removeChild(div);
            saveCookie();
        }
    };
    list.insertBefore(div, list.firstChild);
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

button.onclick = function () {
    var text = prompt("New TO DO:");
    if (text != null && text.trim() != "") {
        addTodo(text);
        saveCookie();
    }
};

loadCookie();

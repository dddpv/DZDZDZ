
function hideAll() {
    document.getElementById("books").style.visibility = "hidden";
    document.getElementById("movies").style.visibility = "hidden";
    document.getElementById("musiks").style.visibility = "hidden";
    document.getElementById("games").style.visibility = "hidden";
}

function books() {
    hideAll();
    document.getElementById("books").style.visibility = "visible";
}

function movies() {
    hideAll();
    document.getElementById("movies").style.visibility = "visible";
}

function musiks() {
    hideAll();
    document.getElementById("musiks").style.visibility = "visible";
}

function games() {
    hideAll();
    document.getElementById("games").style.visibility = "visible";
}

function message() {
    var m = "Фамилия: " + document.forma1.surname.value +
            "\nИмя: " + document.forma1.name.value +
            "\nНомер группы: " + document.forma1.group.value;
    alert(m);
}

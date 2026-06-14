function changeText() {
    document.getElementById("message").innerText =
        "Text has been changed successfully!";
}

function changeColor() {
    document.getElementById("message").style.color =
        "#" + Math.floor(Math.random()*16777215).toString(16);
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");
}
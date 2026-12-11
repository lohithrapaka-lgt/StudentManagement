
function showMessage() {
    alert("Welcome to StudentHub!");

    let name = prompt("Enter your name:");

    if (name != null && name.trim() !== "") {
        alert("Hello " + name + "! Welcome to your learning journey.");
    }
}

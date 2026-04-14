btn = document.getElementById("CheckBtn");
btn.addEventListener("click", function () {
    fullname = document.getElementById("name").value;
    let correct = "You are correct!";
    let incorrect = "It's 'ECMAScript'!";

    if (fullname == "ECMAScript") {
        result = correct;
    }
    else {
        result = incorrect;
    }
    let theSpan = document.getElementById("result");
    theSpan.textContent = result;
})
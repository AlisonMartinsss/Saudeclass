function scroll() {
    var position = window.scrollY;
    var div = document.querySelector(".top-fixed");

    if(position != 0) {
        div.style.display = "block";
    } else {
        div.style.display = "none";
    }
}

var btn = document.querySelector("#top");

btn.addEventListener("click", function() {
    window.scrollTo(0, 0);
});
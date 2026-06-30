var images = document.querySelectorAll(".image img");
var index = 0;
var scrol = null;
var previousbtn = document.getElementById("previous");
var nextbtn = document.getElementById("next");
var slidebtn = document.getElementById("slide");
var stopbtn = document.getElementById("stop");



function show(indexx) {

    for (var i = 0; i < images.length; i++) {
        images[i].classList.remove("block");
    }

    images[indexx].classList.add("block");

    updateButtons();
}



function updateButtons() {

    previousbtn.disabled = (index === 0);
    nextbtn.disabled = (index === images.length - 1);

}



nextbtn.addEventListener("click", function () {

    if (index < images.length - 1) {
        index++;
        show(index);
    }

});



previousbtn.addEventListener("click", function () {

    if (index > 0) {
        index--;
        show(index);
    }

});



slidebtn.addEventListener("click", function () {

   
    clearInterval(scrol);

    scrol = setInterval(function () {

        index++;

        if (index >= images.length) {
            index = 0;
        }

        show(index);

    }, 2000);

});



stopbtn.addEventListener("click", function () {

    clearInterval(scrol);

});


document.addEventListener("keydown", function (e) {

    if (e.key === "ArrowRight") {

        if (index < images.length - 1) {
            index++;
            show(index);
        }

    }

    if (e.key === "ArrowLeft") {

        if (index > 0) {
            index--;
            show(index);
        }

    }

});



show(index);

var lightbox = document.getElementById("lightbox");
var lightImage = document.getElementById("lightImage");
var closeBtn = document.getElementById("close");
for(var i = 0; i < images.length; i++){

    images[i].addEventListener("click", function(){

        lightbox.style.display = "flex";
        lightImage.src = this.src;

    });

}



closeBtn.addEventListener("click", function(){

    lightbox.style.display = "none";

});

lightbox.addEventListener("click", function(e){

    if(e.target == lightbox){
        lightbox.style.display = "none";
 }

});

document.addEventListener("keydown", function(e){
  if(e.key === "Escape"){
        lightbox.style.display = "none";
    }

});
const images = [

"Images/download (6).jpg",

"Images/download.jpg",

"Images/download (1).jpg",

"Images/download (2).jpg",

"Images/images.jpg",

"Images/images (1).jpg"

];

let current = 0;

function openLightbox(index){

current = index;

document.getElementById("lightbox").style.display = "flex";

document.getElementById("lightbox-img").src = images[current];

}

function closeLightbox(){

document.getElementById("lightbox").style.display = "none";

}

function changeImage(step){

current += step;

if(current < 0)

current = images.length - 1;

if(current >= images.length)

current = 0;

document.getElementById("lightbox-img").src = images[current];

}

function filterImages(category){

let imgs = document.querySelectorAll(".gallery img");

imgs.forEach(function(img){

if(category === "all"){

img.style.display = "";

}

else if(img.classList.contains(category)){

img.style.display = "";

}

else{

img.style.display = "none";

}

});

}
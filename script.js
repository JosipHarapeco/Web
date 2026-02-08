const text = "Hi, I'm Joseph";
let index = 0;

function typeEffect(){
    if(index < text.length) {
        document.getElementById("type").textContent += text.charAt(index);
        index++;
        setTimeout(typeEffect, 100);
    }
}
typeEffect();
document.getElementById("year").textContent = new Date().getFullYear();
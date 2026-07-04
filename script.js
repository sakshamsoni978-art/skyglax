for(let i=0;i<250;i++){

let star=document.createElement("div");

star.classList.add("star");

star.style.left=Math.random()*100+"%";

star.style.top=Math.random()*100+"%";

star.style.animationDuration=(Math.random()*3+2)+"s";

document.getElementById("stars").appendChild(star);

}
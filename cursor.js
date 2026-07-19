const dots = [];
const dotCount = 20;

for(let i=0;i<dotCount;i++){

let d = document.createElement("div");
d.className="dot";
document.body.appendChild(d);
dots.push(d);

}

let mouseX = 0;
let mouseY = 0;

document.addEventListener("mousemove",(e)=>{
mouseX = e.clientX;
mouseY = e.clientY;
});

function animate(){

let x = mouseX;
let y = mouseY;

dots.forEach((dot,index)=>{

dot.style.left = x + "px";
dot.style.top = y + "px";

let nextDot = dots[index+1] || dots[0];

x += (nextDot.offsetLeft - x) * 0.3;
y += (nextDot.offsetTop - y) * 0.3;

});

requestAnimationFrame(animate);

}

animate();
function setMode(mode){
  if(mode === 'dark'){
    document.body.style.background = "#111";
    document.body.style.color = "#fff";
  }
  else{
    document.body.style.background = "#f5f5f5";
    document.body.style.color = "#000";
  }
}

function setColor(color){
  document.querySelector(".box").style.background = color;
}
const heroText = document.querySelector(".hero-text h1");

window.addEventListener("load", ()=>{
    heroText.style.transform = "translateY(0)";
    heroText.style.opacity = "1";
});
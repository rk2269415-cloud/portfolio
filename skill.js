// select all skills
let skills = document.querySelectorAll(".skill");

skills.forEach(function(skill){
    skill.addEventListener("click", function(){
        let skillName = skill.querySelector("img").alt;
        alert("You clicked: " + skillName);
    });
});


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
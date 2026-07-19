const projects = document.querySelectorAll(".project");

window.addEventListener("scroll", () => {
projects.forEach(p=>{
const pos = p.getBoundingClientRect().top;
if(pos < window.innerHeight - 100){
p.style.transform="translateY(0)";
p.style.opacity="1";
}
});
});
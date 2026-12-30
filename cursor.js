
const cursor = document.createElement("div");
cursor.className = "custom-cursor";
cursor.innerHTML = '<i class="fa-solid fa-arrow-pointer"></i>';

document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});

document.querySelectorAll("a, button, .project-card").forEach(item => {
    item.addEventListener("mouseenter", () => {
        cursor.classList.add("active");
    });

    item.addEventListener("mouseleave", () => {
        cursor.classList.remove("active");
    });
});

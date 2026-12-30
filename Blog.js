
/* =========================
   LIGHT / DARK MODE
========================= */

function setMode(mode) {

    if (mode === "dark") {

        document.body.classList.add("dark-mode");

        localStorage.setItem("theme", "dark");

    } else {

        document.body.classList.remove("dark-mode");

        localStorage.setItem("theme", "light");

    }

}


/* LOAD SAVED THEME */

document.addEventListener("DOMContentLoaded", function () {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark-mode");

    } else {

        document.body.classList.remove("dark-mode");

    }

});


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


/* =========================
   CONTACT FORM
========================= */

/* =========================
   CONTACT FORM - BACKEND API
========================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const responseMsg = document.getElementById("responseMsg");
        const sendButton = contactForm.querySelector(".send-btn");

        if (!name || !email || !subject || !message) {
            responseMsg.textContent = "Please fill in all fields.";
            return;
        }

        sendButton.disabled = true;
        responseMsg.textContent = "Sending your message...";

        try {

            const response = await fetch(
                "http://localhost:5000/api/contact",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        subject,
                        message
                    })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Something went wrong.");
            }

            responseMsg.textContent = result.message;
            contactForm.reset();

        } catch (error) {

            console.error("Contact form error:", error);

            responseMsg.textContent =
                "Unable to send message. Please try again.";

        } finally {

            sendButton.disabled = false;

        }

    });

}
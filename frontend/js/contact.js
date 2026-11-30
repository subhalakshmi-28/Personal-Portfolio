
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        formStatus.textContent = "Please fill all the fields.";
        formStatus.style.color = "red";
        return;
    }

    try {
        const response = await fetch("https://personal-portfolio-api-eshn.onrender.com/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                subject: "Portfolio Contact",
                message: message
            })
        });

        const result = await response.json();

        if (result.success) {
            formStatus.textContent = "Thank you! Your message was sent successfully.";
            formStatus.style.color = "#38bdf8";
            contactForm.reset();
        } else {
            formStatus.textContent = "Message failed. Please try again.";
            formStatus.style.color = "red";
        }
    } catch (error) {
        formStatus.textContent = "Server connection failed.";
        formStatus.style.color = "red";
    }
});

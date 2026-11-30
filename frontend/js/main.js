
// Website loaded message
document.addEventListener("DOMContentLoaded", function() {

    console.log("Personal Portfolio Website Loaded Successfully!");

    // Navigation links
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(function(link) {
        link.addEventListener("click", function() {
            console.log("Navigation clicked:", link.textContent);
        });
    });

});

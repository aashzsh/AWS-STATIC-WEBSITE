console.log("Portfolio website loaded successfully!");

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        console.log("Navigation clicked:", link.textContent);
    });
});
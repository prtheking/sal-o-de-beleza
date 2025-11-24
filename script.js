document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const messageBox = document.getElementById("messageBox");

    messageBox.classList.remove("hidden");
    messageBox.textContent = "Mensagem enviada com sucesso!";

    setTimeout(() => {
        messageBox.classList.add("hidden");
    }, 4000);

    this.reset();
});

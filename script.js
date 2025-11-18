function toggleMenu() {
    const nav = document.getElementById("nav");
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
}

function submitForm(e) {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
}

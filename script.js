function toggleMenu() {
    document.getElementById("sidebar").classList.toggle("active");
    document.getElementById("overlay").classList.toggle("active");
}

function toggleAccountMenu() {
    document.getElementById("accsidebar").classList.toggle("active");
    document.getElementById("overlay").classList.toggle("active");
}

function closeAll() {
    document.getElementById("sidebar").classList.remove("active");
    document.getElementById("accsidebar").classList.remove("active");
    document.getElementById("overlay").classList.remove("active");
}
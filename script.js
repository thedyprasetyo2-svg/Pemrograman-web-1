console.log("Wesite Pemrograman Web 1");

// Tampilkan pesan saat halaman siap
document.addEventListener("DOMContentLoaded", function () {
    console.log("Halaman berhasil dimuat");

    // Highlight menu aktif
    const links = document.querySelectorAll("nav a");
    const currentPage = window.location.pathname.split("/").pop();

    links.forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.style.color = "#60a5fa";
        }
    });
});

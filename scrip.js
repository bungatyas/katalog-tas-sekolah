function tampilkanDetail(pilihan) {
    // bisa dipakai dengan (this) maupun (0), (1), (2)
    const kartu = typeof pilihan === "number"
        ? document.querySelectorAll(".produk")[pilihan]
        : pilihan;

    const nama = kartu.querySelector("h3").textContent;
    const gambar = document.getElementById("detailGambar");

    document.getElementById("detailNama").textContent = nama;
    document.getElementById("detailBrand").textContent =
        kartu.closest("section").querySelector("h2").textContent;
    document.getElementById("detailHarga").textContent =
        kartu.querySelector("p").textContent;
    document.getElementById("detailDeskripsi").textContent =
        kartu.dataset.deskripsi || "Tas sekolah yang nyaman dipakai sehari-hari.";
    gambar.src = kartu.querySelector("img").getAttribute("src");
    gambar.alt = nama;

    document.getElementById("detailModal").classList.add("aktif");
}

function tutupDetail() {
    document.getElementById("detailModal").classList.remove("aktif");
}

document.getElementById("detailModal").addEventListener("click", function(event) {
    if (event.target === this) {
        tutupDetail();
    }
});

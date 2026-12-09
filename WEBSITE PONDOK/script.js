
document.addEventListener("DOMContentLoaded", function () {

    // TOMBOL DAFTAR SEKARANG
    const tombolDaftar = document.getElementById("tombol-daftar");

    if (tombolDaftar) {
        tombolDaftar.addEventListener("click", function () {
            document.getElementById("pendaftaran").scrollIntoView({
                behavior: "smooth"
            });
        });
    }

    // TOMBOL LIHAT SEJARAH
    const tombolSejarah = document.getElementById("tombol-sejarah");

    if (tombolSejarah) {
        tombolSejarah.addEventListener("click", function () {
            document.getElementById("sejarah").scrollIntoView({
                behavior: "smooth"
            });
        });
    }

    // FORMULIR PENDAFTARAN WHATSAPP
    const form = document.getElementById("form-pendaftaran");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const nama = document.getElementById("nama").value.trim();
            const sekolah = document.getElementById("sekolah").value.trim();
            const orangtua = document.getElementById("orangtua").value.trim();
            const nomor = document.getElementById("nomor").value.trim();
            const jenis = document.getElementById("jenis").value;

            const nomorAdmin = "6281234567890";

            const pesan =
                "Assalamualaikum, saya ingin mendaftar di Pondok Pesantren Nurul Ihsan.\n\n" +
                "Nama: " + nama + "\n" +
                "Asal Sekolah: " + sekolah + "\n" +
                "Nama Orang Tua: " + orangtua + "\n" +
                "Nomor WhatsApp: " + nomor + "\n" +
                "Jenis Pendaftaran: " + jenis;

            const linkWhatsApp =
                "https://wa.me/" + nomorAdmin +
                "?text=" + encodeURIComponent(pesan);

            window.location.href = linkWhatsApp;
        });
    }

});

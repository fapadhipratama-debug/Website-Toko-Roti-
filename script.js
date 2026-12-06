
// ==================================
// 1. PENYIMPANAN KERANJANG
// ==================================

let keranjang = [];

try {
    const dataTersimpan = JSON.parse(
        localStorage.getItem("keranjang")
    );

    if (Array.isArray(dataTersimpan)) {
        keranjang = dataTersimpan;
    }
} catch (error) {
    keranjang = [];
}

const tombolTambah = document.querySelectorAll(".tambah-keranjang");
let timerNotifikasi;

function tampilkanNotifikasi(pesan) {
    const notifikasi = document.getElementById("notifikasi");

    notifikasi.textContent = pesan;
    notifikasi.classList.add("aktif");

    clearTimeout(timerNotifikasi);

    timerNotifikasi = setTimeout(function() {
        notifikasi.classList.remove("aktif");
    }, 2500);
}

// ==================================
// 2. MENAMPILKAN KERANJANG
// ==================================

function tampilkanKeranjang() {
    let jumlah = 0;
    let totalHarga = 0;

    const daftar = document.getElementById("daftar-belanja");

    daftar.innerHTML = "";

    keranjang.forEach(function(item) {
        const diskon = Number(item.diskon) || 0;

        const hargaAkhir = Math.round(
            item.harga * (100 - diskon) / 100
        );

        const subtotal = hargaAkhir * item.jumlah;

        jumlah += item.jumlah;
        totalHarga += subtotal;

        const li = document.createElement("li");

        const informasi = document.createElement("span");

        informasi.textContent =
            `${item.nama} x ${item.jumlah} - Rp${subtotal.toLocaleString("id-ID")} (Diskon ${diskon}%)`;

        const tombolHapus = document.createElement("button");

        tombolHapus.textContent = "Hapus";

        tombolHapus.addEventListener("click", function() {
            keranjang = keranjang.filter(function(produk) {
                return produk.nama !== item.nama;
            });

            tampilkanKeranjang();tampilkanNotifikasi(
    nama + " berhasil ditambahkan ke keranjang!"
);
        });

        li.appendChild(informasi);
        li.appendChild(tombolHapus);

        daftar.appendChild(li);
    });

    document.getElementById("jumlah").textContent = jumlah;

    document.getElementById("total").textContent =
        totalHarga.toLocaleString("id-ID");

    localStorage.setItem(
        "keranjang",
        JSON.stringify(keranjang)
    );
}


// ==================================
// 3. MENAMBAHKAN PRODUK
// ==================================

tombolTambah.forEach(function(button) {
    button.addEventListener("click", function() {

        const nama = button.dataset.nama;
        const harga = Number(button.dataset.harga);
        const diskon = Number(button.dataset.diskon) || 0;

        const produk = keranjang.find(function(item) {
            return item.nama === nama;
        });

        if (produk) {
            produk.jumlah++;
            produk.diskon = diskon;
        } else {
            keranjang.push({
                nama: nama,
                harga: harga,
                diskon: diskon,
                jumlah: 1
            });
        }

        tampilkanKeranjang();
    });
});


// ==================================
// 4. CHECKOUT
// ==================================

const tombolCheckout = document.getElementById("buka-checkout");
const formCheckout = document.getElementById("form-checkout");

tombolCheckout.addEventListener("click", function() {

    if (keranjang.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    formCheckout.hidden = false;

    formCheckout.scrollIntoView({
        behavior: "smooth"
    });
});

formCheckout.addEventListener("submit", function(event) {

    event.preventDefault();

    if (keranjang.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    const nama = document.getElementById("nama-pelanggan").value;
    const alamat = document.getElementById("alamat-pelanggan").value;

    alert(
        "Pesanan simulasi berhasil!\n" +
        "Nama: " + nama + "\n" +
        "Alamat: " + alamat
    );

    keranjang = [];

    tampilkanKeranjang();

    formCheckout.reset();
    formCheckout.hidden = true;
});


// ==================================
// 5. PENCARIAN PRODUK
// ==================================

const pencarian = document.getElementById("cari-produk");

const semuaProduk = document.querySelectorAll(".produk");

const tombolKategori = document.querySelectorAll(".filter-kategori");

let kategoriAktif = "semua";


// ==================================
// 6. FILTER KATEGORI DAN PENCARIAN
// ==================================

function filterProduk() {

    const kataKunci = pencarian.value.toLowerCase();

    semuaProduk.forEach(function(produk) {

        const nama = produk.querySelector("h3")
            .textContent.toLowerCase();

        const kategori = produk.dataset.kategori;

        const cocokNama = nama.includes(kataKunci);

        const cocokKategori =
            kategoriAktif === "semua" ||
            kategori === kategoriAktif;

        produk.style.display =
            cocokNama && cocokKategori
                ? "inline-block"
                : "none";
    });
}

pencarian.addEventListener("input", filterProduk);

tombolKategori.forEach(function(tombol) {

    tombol.addEventListener("click", function() {

        kategoriAktif = tombol.dataset.kategori;

        filterProduk();
    });
});


// ==================================
// 7. MENJALANKAN DATA AWAL
// ==================================

tampilkanKeranjang();
filterProduk();
// DETAIL PRODUK

const tombolDetail = document.querySelectorAll(".lihat-detail");

const modalDetail = document.getElementById("modal-detail");

const judulDetail = document.getElementById("judul-detail");

const deskripsiDetail = document.getElementById("deskripsi-detail");

const hargaDetail = document.getElementById("harga-detail");
const gambarDetail = document.getElementById("gambar-detail");
const tombolTutup = document.getElementById("tutup-detail");

tombolDetail.forEach(function(button) {

    button.addEventListener("click", function() {

        const produk = button.closest(".produk");

        const nama = produk.querySelector("h3").textContent;

        const tombolBeli = produk.querySelector(".tambah-keranjang");

        const harga = Number(tombolBeli.dataset.harga);

        const diskon = Number(tombolBeli.dataset.diskon) || 0;

        const hargaAkhir = Math.round(
            harga * (100 - diskon) / 100
        );

        judulDetail.textContent = nama;
const gambarProduk = produk.querySelector(".gambar-produk");

if (gambarProduk) {
    gambarDetail.src = gambarProduk.src;
    gambarDetail.alt = nama;
}
        deskripsiDetail.textContent = button.dataset.deskripsi;

        hargaDetail.textContent =
            "Rp" + hargaAkhir.toLocaleString("id-ID");

        modalDetail.hidden = false;
    });
});

tombolTutup.addEventListener("click", function() {
    modalDetail.hidden = true;
});

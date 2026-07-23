class Produk {
    constructor(nama, harga) {
        this.nama = nama;
        this.harga = harga;
    }

    tampilkan() {
        console.log(`Produk: ${this.nama}`);
        console.log(`Harga: Rp${this.harga}`);
    }
}

const produk1 = new Produk("sabun", 140000);
const produk2 = new Produk("kuris", 300000);
const produk3 = new Produk("sapu lidi", 30000);

produk1.tampilkan();
produk2.tampilkan();
produk3.tampilkan();
// Harga produk
const harga = {
    nasi3k: 3000,
    nasi5k: 5000,
    minuman: 1000,
    kerupuk: 1000,
    kuePuksi: 1000,
    kueBasa: 1000
};

// Fungsi untuk menyimpan stok awal ke localStorage
function simpanStokAwal() {
    const stokAwal = {
        nasi3k: document.getElementById('stokNasi3k').value,
        nasi5k: document.getElementById('stokNasi5k').value,
        minuman: document.getElementById('stokMinuman').value,
        kerupuk: document.getElementById('stokKerupuk').value,
        kuePuksi: document.getElementById('stokKuePuksi').value,
        kueBasa: document.getElementById('stokKueBasa').value
    };
    localStorage.setItem('stokAwalPenjualan', JSON.stringify(stokAwal));
}

// Fungsi untuk memuat stok awal dari localStorage
function muatStokAwal() {
    const dataStokAwal = localStorage.getItem('stokAwalPenjualan');
    if (dataStokAwal) {
        const stokAwal = JSON.parse(dataStokAwal);
        document.getElementById('stokNasi3k').value = stokAwal.nasi3k;
        document.getElementById('stokNasi5k').value = stokAwal.nasi5k;
        document.getElementById('stokMinuman').value = stokAwal.minuman;
        document.getElementById('stokKerupuk').value = stokAwal.kerupuk;
        document.getElementById('stokKuePuksi').value = stokAwal.kuePuksi;
        document.getElementById('stokKueBasa').value = stokAwal.kueBasa;
    }
}

// Fungsi untuk menampilkan tanggal saat ini
function tampilkanTanggal() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = now.toLocaleDateString('id-ID', options);
    document.getElementById('tanggalLaporan').textContent = formattedDate;
}

// Fungsi utama untuk menghitung penjualan
function hitungPenjualan(event) {
    if (event) {
        event.preventDefault();
    }

    // Ambil data stok awal
    const stokNasi3k = parseInt(document.getElementById('stokNasi3k').value) || 0;
    const stokNasi5k = parseInt(document.getElementById('stokNasi5k').value) || 0;
    const stokMinuman = parseInt(document.getElementById('stokMinuman').value) || 0;
    const stokKerupuk = parseInt(document.getElementById('stokKerupuk').value) || 0;
    const stokKuePuksi = parseInt(document.getElementById('stokKuePuksi').value) || 0;
    const stokKueBasa = parseInt(document.getElementById('stokKueBasa').value) || 0;

    // Ambil data sisa barang
    const sisaNasi3k = parseInt(document.getElementById('sisaNasi3k').value) || 0;
    const sisaNasi5k = parseInt(document.getElementById('sisaNasi5k').value) || 0;
    const sisaMinuman = parseInt(document.getElementById('sisaMinuman').value) || 0;
    const sisaKerupuk = parseInt(document.getElementById('sisaKerupuk').value) || 0;
    const sisaKuePuksi = parseInt(document.getElementById('sisaKuePuksi').value) || 0;
    const sisaKueBasa = parseInt(document.getElementById('sisaKueBasa').value) || 0;

    // Hitung jumlah barang yang laku terjual
    const lakuNasi3k = Math.max(0, stokNasi3k - sisaNasi3k);
    const lakuNasi5k = Math.max(0, stokNasi5k - sisaNasi5k);
    const lakuMinuman = Math.max(0, stokMinuman - sisaMinuman);
    const lakuKerupuk = Math.max(0, stokKerupuk - sisaKerupuk);
    const lakuKuePuksi = Math.max(0, stokKuePuksi - sisaKuePuksi);
    const lakuKueBasa = Math.max(0, stokKueBasa - sisaKueBasa);

    // Hitung total uang per item
    const jumlahUangNasi3k = lakuNasi3k * harga.nasi3k;
    const jumlahUangNasi5k = lakuNasi5k * harga.nasi5k;
    const jumlahUangMinuman = lakuMinuman * harga.minuman;
    const jumlahUangKerupuk = lakuKerupuk * harga.kerupuk;
    const jumlahUangKuePuksi = lakuKuePuksi * harga.kuePuksi;
    const jumlahUangKueBasa = lakuKueBasa * harga.kueBasa;

    // Hitung total barang yang laku
    const totalBarangLaku = lakuNasi3k + lakuNasi5k + lakuMinuman + lakuKerupuk + lakuKuePuksi + lakuKueBasa;

    // Hitung total pemasukan
    const totalPemasukan = jumlahUangNasi3k + jumlahUangNasi5k + jumlahUangMinuman + jumlahUangKerupuk + jumlahUangKuePuksi + jumlahUangKueBasa;

    // Tampilkan hasil
    document.getElementById('totalPemasukan').textContent = `Rp ${totalPemasukan.toLocaleString('id-ID')}`;
    document.getElementById('totalBarangLaku').textContent = totalBarangLaku;

    // Sembunyikan semua baris detail penjualan
    document.querySelectorAll('#detailTableBody tr').forEach(row => {
        row.style.display = 'none';
    });

    // Tampilkan baris hanya jika stok awalnya > 0
    if (stokNasi3k > 0) {
        document.getElementById('rowNasi3k').style.display = '';
        document.getElementById('lakuNasi3k').textContent = lakuNasi3k;
        document.getElementById('jumlahUangNasi3k').textContent = `Rp ${jumlahUangNasi3k.toLocaleString('id-ID')}`;
    }

    if (stokNasi5k > 0) {
        document.getElementById('rowNasi5k').style.display = '';
        document.getElementById('lakuNasi5k').textContent = lakuNasi5k;
        document.getElementById('jumlahUangNasi5k').textContent = `Rp ${jumlahUangNasi5k.toLocaleString('id-ID')}`;
    }

    if (stokMinuman > 0) {
        document.getElementById('rowMinuman').style.display = '';
        document.getElementById('lakuMinuman').textContent = lakuMinuman;
        document.getElementById('jumlahUangMinuman').textContent = `Rp ${jumlahUangMinuman.toLocaleString('id-ID')}`;
    }
    
    if (stokKerupuk > 0) {
        document.getElementById('rowKerupuk').style.display = '';
        document.getElementById('lakuKerupuk').textContent = lakuKerupuk;
        document.getElementById('jumlahUangKerupuk').textContent = `Rp ${jumlahUangKerupuk.toLocaleString('id-ID')}`;
    }

    if (stokKuePuksi > 0) {
        document.getElementById('rowKuePuksi').style.display = '';
        document.getElementById('lakuKuePuksi').textContent = lakuKuePuksi;
        document.getElementById('jumlahUangKuePuksi').textContent = `Rp ${jumlahUangKuePuksi.toLocaleString('id-ID')}`;
    }

    if (stokKueBasa > 0) {
        document.getElementById('rowKueBasa').style.display = '';
        document.getElementById('lakuKueBasa').textContent = lakuKueBasa;
        document.getElementById('jumlahUangKueBasa').textContent = `Rp ${jumlahUangKueBasa.toLocaleString('id-ID')}`;
    }

    // Tampilkan atau sembunyikan seluruh bagian Detail Penjualan
    const detailPenjualanSection = document.getElementById('detailPenjualanSection');
    if (stokNasi3k > 0 || stokNasi5k > 0 || stokMinuman > 0 || stokKerupuk > 0 || stokKuePuksi > 0 || stokKueBasa > 0) {
        detailPenjualanSection.style.display = 'block';
    } else {
        detailPenjualanSection.style.display = 'none';
    }

    // Tampilkan tanggal setelah penghitungan selesai
    tampilkanTanggal();
}

// Fungsi untuk mencetak laporan sebagai gambar
function cetakSebagaiGambar() {
    const laporanElement = document.getElementById('laporan');
    
    html2canvas(laporanElement, {
        scale: 4, // Menggunakan skala 4 untuk resolusi gambar yang lebih tinggi
        useCORS: true,
        backgroundColor: '#f4f7f6'
    }).then(canvas => {
        const image = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = image;
        link.download = `Laporan-Penjualan-${new Date().toLocaleDateString('id-ID')}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
}

// Fungsi untuk mencetak laporan sebagai PDF (pas satu halaman)
function cetakSebagaiPdf() {
    const laporanElement = document.getElementById('laporan');

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('p', 'mm', 'a4');

    html2canvas(laporanElement, {
        scale: 2, // Menggunakan skala yang lebih kecil untuk efisiensi PDF
        useCORS: true,
        backgroundColor: '#f4f7f6'
    }).then(canvas => {
        const imgData = canvas.toDataURL('image/jpeg');
        
        // Ukuran kertas A4 dalam mm
        const a4Width = 210;
        const a4Height = 297;
        const margin = 10; // Margin 10mm
        
        const contentWidth = a4Width - (2 * margin);
        const contentHeight = a4Height - (2 * margin);

        // Menghitung skala agar gambar pas di satu halaman
        const ratio = Math.min(contentWidth / canvas.width, contentHeight / canvas.height);
        const imgWidth = canvas.width * ratio;
        const imgHeight = canvas.height * ratio;

        // Menghitung posisi tengah
        const xPosition = (a4Width - imgWidth) / 2;
        const yPosition = (a4Height - imgHeight) / 2;

        // Menambahkan gambar ke PDF dengan ukuran yang sudah disesuaikan
        doc.addImage(imgData, 'JPEG', xPosition, yPosition, imgWidth, imgHeight);
        
        // Menyimpan file PDF
        doc.save(`Laporan-Penjualan-${new Date().toLocaleDateString('id-ID')}.pdf`);
    });
}

// Event listener untuk tombol submit dan cetak
document.getElementById('formPenjualan').addEventListener('submit', hitungPenjualan);
document.getElementById('cetakGambarButton').addEventListener('click', cetakSebagaiGambar);
document.getElementById('cetakPdfButton').addEventListener('click', cetakSebagaiPdf);

// Simpan stok awal saat ada perubahan input
document.getElementById('formPenjualan').querySelectorAll('input[type="number"]').forEach(input => {
    if (input.id.startsWith('stok')) {
        input.addEventListener('change', simpanStokAwal);
    }
});

// Muat data saat halaman pertama kali dibuka
document.addEventListener('DOMContentLoaded', () => {
    muatStokAwal();
    hitungPenjualan();
    tampilkanTanggal(); // Panggil fungsi saat halaman pertama kali dimuat
});
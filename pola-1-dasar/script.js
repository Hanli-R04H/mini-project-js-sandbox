//Pola 1 (Tangkap, Dengar, Ubah)

// 1. Tangkap
const teks_status = document.querySelector('#teks-status');
const tombol_aksi = document.querySelector('#tombol-aksi');
const tombol_reset = document.querySelector('#tombol-reset');

// 2. Dengar
tombol_aksi.addEventListener('click', function(){
    // 3. Ubah
    teks_status.textContent = 'Mantap ! Tombol berhasil Diklik!';
})

// 2. Dengar
tombol_reset.addEventListener('click', function(){
    // 3. Ubah
    teks_status.textContent = "Belum Diklik";
})

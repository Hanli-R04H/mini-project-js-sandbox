// 1. Tangkap
const tombol_buka = document.querySelector('#tombol-buka');
const tombol_tutup = document.querySelector('#tombol-tutup');
const panel_catatan = document.querySelector('#panel-catatan');

// 2. Dengar klik tombol buka dengan 3. Ubah (pasang class .tampil)
tombol_buka.addEventListener('click', function(){
    // 3. Ubah
    panel_catatan.classList.add('tampil');
});

// 2. Dengar klik tombol tutup dengan 3. Ubah (pasang class .tampil)
tombol_tutup.addEventListener('click', function(){
    panel_catatan.classList.remove('tampil');
});


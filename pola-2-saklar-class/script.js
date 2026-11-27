// 1. TANGKAP
const kartu = document.querySelector('#kartu-karya');
const tombol_sorot= document.querySelector('#tombol-sorot');
const box_card = document.querySelector('#box-card-karya')

// 2. Dengar
tombol_sorot.addEventListener('click', function(){
    // 3 UBAH (pakai saklar class)
    kartu.classList.toggle('hanli');
    box_card.classList.toggle('box-card-bgc');
})


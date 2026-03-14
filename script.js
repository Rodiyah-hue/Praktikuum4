// ==============================
// FITUR 1: DARK MODE TOGGLE
// ==============================
const darkToggleBtn = document.querySelector('#dark-toggle');
const body = document.body;

darkToggleBtn.addEventListener('click', function() {
  // Toggle class dark-mode di body
  body.classList.toggle('dark-mode');

  // Cek apakah dark mode sekarang aktif
  const isDarkMode = body.classList.contains('dark-mode');

  // Update teks tombol
  if (isDarkMode) {
    darkToggleBtn.textContent = '☀️';
  } else {
    darkToggleBtn.textContent = '🌙';
  }
});

// ==============================
// FITUR 2: COUNTER
// ==============================

let count = 0;
const angkaDisplay = document.querySelector('#angka-counter');
const pesanDisplay = document.querySelector('#counter-pesan');
const btnTambah = document.querySelector('#btn-tambah');
const btnKurang = document.querySelector('#btn-kurang');

function updatePesan(n) {
  if (n === 0) pesanDisplay.textContent = 'Yuk mulai minum air!';
  else if (n < 4) pesanDisplay.textContent = 'Dikit banget nih...';
  else if (n < 8) pesanDisplay.textContent = 'Lumayan, terus tambah! 💧';
  else pesanDisplay.textContent = 'Keren! Sudah cukup minum air hari ini! 🎉';
}

btnTambah.addEventListener('click', function(){
  count++;
  angkaDisplay.textContent = count;
  updatePesan(count);

  if(count === 10){
    tampilkanConfetti();
  }
});

btnKurang.addEventListener('click', function(){
  if(count > 0){
    count--;
    angkaDisplay.textContent = count;
    updatePesan(count);
  }
});

function tampilkanConfetti(){
  const container = document.querySelector('#confetti');

  for(let i=0;i<25;i++){
    const confetti = document.createElement('span');

    confetti.textContent = "🎉";
    confetti.className = "confetti-item";

    confetti.style.left = Math.random()*100 + "%";

    container.appendChild(confetti);

    setTimeout(()=>{
      confetti.remove();
    },2000);
  }
}

// ==============================
// FITUR 3: VALIDASI FORM
// ==============================

const btnKirim = document.querySelector('#btn-kirim');
const inputNama = document.querySelector('#input-nama');
const inputEmail = document.querySelector('#input-email');
const inputPesan = document.querySelector('#input-pesan');
const formFeedback = document.querySelector('#form-feedback');

function tampilkanPesan(teks, tipe) {
  formFeedback.textContent = teks;
  formFeedback.className = 'feedback ' + tipe; // set class
}

function isEmailValid(email) {
  // Regex sederhana untuk cek format email
  return email.includes('@') && email.includes('.');
}

btnKirim.addEventListener('click', function() {
  const nama = inputNama.value.trim();
  const email = inputEmail.value.trim();
  const pesan = inputPesan.value.trim();

  // Validasi: field kosong
  if (nama === '' || email === '' || pesan === '') {
    tampilkanPesan('⚠️ Semua field harus diisi!', 'error');
    return; // stop eksekusi di sini
  }

  // Validasi: format email
  if (!isEmailValid(email)) {
    tampilkanPesan('⚠️ Format email tidak valid! Contoh: nama@email.com', 'error');
    return;
  }

  // Jika semua valid
  tampilkanPesan('✅ Pesan berhasil dikirim! Terima kasih, ' + nama + '!', 'success');

  // Kosongkan form setelah berhasil
  inputNama.value = '';
  inputEmail.value = '';
  inputPesan.value = '';
});

// ==============================
// FITUR 4: STICKY NAVBAR
// ==============================
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function(){
  if(window.scrollY > 50){
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ==============================
// FITUR 5: SMOOTH SCROLL
// ==============================
document.querySelectorAll('.navbar__links a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();

    const targetID = this.getAttribute('href');
    const targetSection = document.querySelector(targetID);

    targetSection.scrollIntoView({
      behavior: 'smooth'
    });
  });
});



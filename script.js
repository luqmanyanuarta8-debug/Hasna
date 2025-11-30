// Elemen halaman 1
const nameInput = document.getElementById('name');
const confirmBtn = document.getElementById('confirm');
const clearBtn = document.getElementById('clear');
const modal = document.getElementById('modal');
const confName = document.getElementById('confName');
const yes = document.getElementById('yes');
const no = document.getElementById('no');

// Elemen halaman 2–5
const page1 = document.getElementById('page1');
const page2 = document.getElementById('page2');
const page3 = document.getElementById('page3');
const page4 = document.getElementById('page4');

const nameCard = document.getElementById('nameCard');
const finalName = document.getElementById('finalName');
const toMessage = document.getElementById('toMessage');
const backToCard = document.getElementById('backToCard');
const goToSpecial = document.getElementById('goToSpecial');
const openExternal = document.getElementById('openExternal');
const backToMessage = document.getElementById('backToMessage');

let currentName = 'Teman';

function sanitize(str){
  return String(str).replace(/</g, '&lt;').replace(/>/g, '&gt;').trim();
}

function showPage(page){
  [page1,page2,page3,page4].forEach(p => p.classList.remove('active'));
  page.classList.add('active');
  window.scrollTo({top:0, behavior:'smooth'});
}

// ===== HALAMAN 1: TOMBOL CONFIRM =====
confirmBtn.addEventListener('click', ()=>{
  const val = sanitize(nameInput.value);
  if(!val){
    alert('Mohon masukkan nama terlebih dahulu.');
    nameInput.focus();
    return;
  }
  confName.textContent = val;
  modal.style.display = 'flex';
});

// Clear input
clearBtn.addEventListener('click', ()=>{
  nameInput.value = '';
  nameInput.focus();
});

// Modal batal
no.addEventListener('click', ()=>{
  modal.style.display = 'none';
});

// Modal konfirmasi YA → lanjut ke halaman 2
yes.addEventListener('click', ()=>{
  currentName = sanitize(nameInput.value) || 'Teman';
  nameCard.textContent = currentName;
  finalName.textContent = currentName;

  modal.style.display = 'none';
  showPage(page2);
});

// Enter = klik Confirm
nameInput.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter'){ confirmBtn.click(); }
});

// Tombol “Lanjut ke ucapan” di kartu → page3
toMessage.addEventListener('click', ()=>{
  showPage(page3);
});

// Tombol kembali ke kartu
backToCard.addEventListener('click', ()=>{
  showPage(page2);
});

// Tombol ke halaman spesial (page4)
goToSpecial.addEventListener('click', ()=>{
  showPage(page4);
});

// Tombol kembali dari halaman spesial ke ucapan
backToMessage.addEventListener('click', ()=>{
  showPage(page3);
});

// Tombol buka link eksternal (halaman ke-5 beneran, di tab baru)
openExternal.addEventListener('click', ()=>{
  window.open('https://luqmanyanuarta8-debug.github.io/Ucapan-Selamat/', '_blank');
});

const buttons = document.querySelectorAll('button');
const modal = document.getElementById("myModal");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.querySelector("#modal-body");
const closeBtn = document.querySelector(".close");

const desc = {
    card1: "testing",
    card2: "testing"
    
};

// daftar ramalan PER card
const horoscopes = {
  card1: [
    "Cinta kamu akan mekar 🌹",
    "Seseorang diam-diam merindukanmu ❤️",
    "Ada kabar manis datang",
  ],
  card2: [
    "Kariermu akan naik level 🚀",
    "Kerja kerasmu mulai terlihat",
    "Kamu akan dapat peluang baru",
  ],
  card3: [
    "Keuanganmu stabil 💰",
    "Rejeki kecil tapi sering datang",
    "Waspadai pengeluaran kecil",
  ],
  card4: [
    "Kesehatanmu membaik 🍀",
    "Tidur cukup bikin energi penuh",
    "Olahraga kecil bikin mood bagus",
  ],
  card5: [
    "Persahabatan makin erat 🤝",
    "Ada teman lama yang menghubungi",
    "Lingkunganmu bawa energi positif",
  ],
  card6: [
    "Perjalanan baru menantimu ✈️",
    "Kamu akan menemukan tempat baru",
    "Perjalanan singkat bikin bahagia",
  ],
  card7: [
    "Hari penuh inspirasi 🎨",
    "Kreativitasmu sedang tinggi",
    "Ada ide baru yang bisa dijalankan",
  ],
  card8: [
    "Kamu akan dapat kejutan 🎁",
    "Hari penuh keberuntungan kecil",
    "Senyummu menular ke sekitar"
  ],
  card9: [
    "Belajar hal baru hari ini 📚",
    "Pengetahuan baru membuka peluang",
    "Jangan ragu mencoba sesuatu baru",
  ],
  card10: [
    "Orang terdekat bangga padamu 🌟",
    "Kamu jadi inspirasi buat orang lain",
    "Ada apresiasi kecil yang bikin senang",
  ],
  card11: [
    "Intuisimu kuat hari ini 🔮",
    "Percaya firasatmu sendiri",
    "Kamu bisa membaca suasana dengan baik",
  ],
  card12: [
    "Sabar adalah kunci hari ini 🗝️",
    "Hal baik datang pada waktunya",
    "Jangan terburu-buru ambil keputusan",
  ],
};

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const btnClass = button.classList[0]; 
    const pilihan = horoscopes[btnClass]; 
      const deskripsi = desc[btnClass] || "";

    if (pilihan) {
      const rand = Math.floor(Math.random() * pilihan.length);
      modalTitle.textContent = button.textContent;
      modalBody.textContent = pilihan[rand];
      modalBody.innerHTML = deskripsi + "<br>" + pilihan[rand]; 
      modal.style.display = "block";
    } else {
      modalTitle.textContent = button.textContent;
      modalBody.textContent = "try again next time :)";
      modal.style.display = "block";
    }
  });
});

// close modal
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

const cities = [
  {
    id: "istanbul",
    name: "İstanbul",
    x: 194,
    y: 172,
    icon: "🧿",
    subtitle: "Boğazın iki yakası",
    description: "İki kıtanın buluştuğu şehir; deniz, tarih ve benzersiz tatlar.",
    foods: [
      { name: "Sultanahmet Köftesi", detail: "Tarihin tadı", description: "Izgara köfte, hafif baharat ve pide yanında servis edilir.", emoji: "🍢", photo: "sultanahmet-koftesi", speech: "Sultanahmet köftesi" },
      { name: "Balık Ekmek", detail: "Boğaz lezzeti", description: "Izgara veya buğulanan balık, ekmek içinde salata ve limonla sunulur.", emoji: "🐟", photo: "balik-ekmek", speech: "Balık ekmek" },
      { name: "Saray Lokumu", detail: "Osmanlı tatlısı", description: "Nişasta ve şekerle hazırlanan lokum, gülsuyu veya fıstıkla aromalandırılır.", emoji: "🍬", photo: "saray-lokumu", speech: "Saray lokumu" }
    ]
  },
  {
    id: "edirne",
    name: "Edirne",
    x: 138,
    y: 176,
    icon: "🥟",
    subtitle: "Tarihin ve ciğerin şehri",
    description: "Selimiye’nin gölgesinde, damakta Edirne usulü lezzetler.",
    foods: [
      { name: "Edirne Ciğeri", detail: "Tava ve çıtır", description: "İnce dilimlenmiş kuzu ciğeri çok sıcak yağda çıtırlaştırılır ve acı soğanla sunulur.", emoji: "🥩", photo: "edirne-cigeri", speech: "Edirne ciğeri" },
      { name: "Badem Ezmesi", detail: "Osmanlı tatlısı", description: "Öğütülmüş badem, şeker ve suyla kıvamlı bir helva gibi hazırlanır.", emoji: "🥜", photo: "badem-ezmesi", speech: "Badem ezmesi" },
      { name: "Deve Dişi", detail: "Fırın lezzeti", description: "Şekli deve dişine benzer, ince hamurdan açılıp fırında pişen yöresel tatlıdır.", emoji: "🥧", photo: "deve-disi", speech: "Deve dişi tatlısı" }
    ]
  },
  {
    id: "izmir",
    name: "İzmir",
    x: 178,
    y: 322,
    icon: "🪁",
    subtitle: "Ege’nin incisi",
    description: "Mavi deniz, zeytin ve otlarla doldurulmuş doyumsuz bir yolculuk.",
    foods: [
      { name: "İzmir Kumru", detail: "Çörek ekmekte özel", description: "Susamlı, sert ve dışı kızarmış çörek ekmeğin içinde peynir, sucuk veya domates bulunur.", emoji: "🥪", photo: "izmir-kumru", speech: "İzmir kumru" },
      { name: "Boyoz", detail: "Çıtır kahvaltı", description: "Sade hamurdan açılır, bol yağla katman katman yapılır ve kahvaltıda pişmiş yumurtayla yenir.", emoji: "🥐", photo: "boyoz", speech: "Boyoz" },
      { name: "İzmir Lokması", detail: "Tatlı klasik", description: "Mayalı hamur küçük toplar halinde kızartılır, şerbetle tatlandırılır ve sıcak servis edilir.", emoji: "🍩", photo: "izmir-lokmasi", speech: "İzmir lokması" }
    ]
  },
  {
    id: "antalya",
    name: "Antalya",
    x: 332,
    y: 350,
    icon: "🍊",
    subtitle: "Turkuazın başkenti",
    description: "Akdeniz güneşi, tarihî sokaklar ve narenciye kokan bir deneyim.",
    foods: [
      { name: "Piyaz", detail: "Tahinli lezzet", description: "Haşlanmış kuru fasulye, bol soğan, maydanoz, kekik ve tahinli limon sosuyla hazırlanır.", emoji: "🥗", photo: "piyaz", speech: "Antalya piyazı" },
      { name: "Şiş Köfte", detail: "Izgara ustası", description: "Baharatlı kıyma şişe sarılarak kömür ateşinde pişer, lavaş ve közlenmiş sebzeyle sunulur.", emoji: "🍢", photo: "sis-kofte", speech: "Şiş köfte" },
      { name: "Portakal Reçeli", detail: "Güneşin reçeli", description: "İnce dilimlenmiş taze portakal kabuğu şekerli şerbetle uzun süre kaynatılır.", emoji: "🍊", photo: "portakal-receli", speech: "Portakal reçeli" }
    ]
  },
  {
    id: "gaziantep",
    name: "Gaziantep",
    x: 635,
    y: 294,
    icon: "🌰",
    subtitle: "Lezzet şehri",
    description: "Antep fıstığı, baharat kokuları ve UNESCO tatlarıyla dolu şehir.",
    foods: [
      { name: "Antep Katmeri", detail: "Fıstıkla doldurulmuş", description: "İnce yufka katları arasına Antep fıstığı kreması konur, tereyağı ve kaymakla sıcak servis edilir.", emoji: "🥞", photo: "antep-katmeri", speech: "Antep katmeri" },
      { name: "Yuvalama", detail: "Geleneksel çorba", description: "Bulgurlu küçük köfteler pirinç ve nohutla yoğurtlu ekşi çorba içinde pişirilir.", emoji: "🥣", photo: "yuvalama", speech: "Yuvalama" },
      { name: "Beyran", detail: "Kahvaltının kralı", description: "Haşlanmış kuzu eti, pirinç ve pirinç suyu yoğun çorba şeklinde pişirilir, sarımsak ve yağ eklenir.", emoji: "🍲", photo: "beyran", speech: "Beyran çorbası" }
    ]
  },
  {
    id: "trabzon",
    name: "Trabzon",
    x: 680,
    y: 148,
    icon: "🥜",
    subtitle: "Karadeniz’in yeşili",
    description: "Sisli dağlar, yüksek yaylalar ve doyurucu Karadeniz mutfağı.",
    foods: [
      { name: "Akçaabat Köfte", detail: "Duman gibi pişmiş", description: "Dana veya dana-koyun kıyması yoğrulur, elle şekil verilerek az baharatla kömür ateşinde ızgara edilir.", emoji: "🍔", photo: "akcabat-kofte", speech: "Akçaabat köftesi" },
      { name: "Hamsi Tava", detail: "Karadeniz usulü", description: "Temizlenmiş hamsiler mısır unu veya unla kaplanır, büyük tavada çıtır hale gelene kadar kızartılır.", emoji: "🐟", photo: "hamsi-tava", speech: "Hamsi tava" },
      { name: "Trabzon Laz Böreği", detail: "Tatlı müthiş", description: "İnce yufka ve krema kıvamlı muhallebi kat kat dizilir, üzerine şerbet dökülerek pişirilir.", emoji: "🍰", photo: "laz-boregi", speech: "Laz böreği" }
    ]
  },
  {
    id: "kayseri",
    name: "Kayseri",
    x: 500,
    y: 260,
    icon: "🧄",
    subtitle: "Pastırmanın merkezi",
    description: "Erciyes’in gölgesinde pastırma, mantı ve sarma tatları.",
    foods: [
      { name: "Kayseri Mantısı", detail: "İnce hamur", description: "Hamur küçük karelere kesilir, kıymalı harçla doldurulur ve yoğurt, sarımsak, tereyağı sosuyla sunulur.", emoji: "🥟", photo: "kayseri-mantisi", speech: "Kayseri mantısı" },
      { name: "Pastırma", detail: "Baharatlı klasik", description: "Dana eti tuzlanıp çemenle kaplanır, kurutulur ve ince dilimler halinde sunulur.", emoji: "🥩", photo: "pastirma", speech: "Kayseri pastırması" },
      { name: "Yağ Mantısı", detail: "Kayseri damak tadı", description: "Küçük mantılar haşlanıp tereyağı ve yoğurtla servis edilir, üzerinde kızdırılmış salça bulunabilir.", emoji: "🍲", photo: "yag-mantisi", speech: "Yağ mantısı" }
    ]
  },
  {
    id: "konya",
    name: "Konya",
    x: 417,
    y: 318,
    icon: "🌾",
    subtitle: "Mevlananın şehri",
    description: "Geniş bozkırlar, asırlık değerler ve sıcak sofralar.",
    foods: [
      { name: "Etli Ekmek", detail: "Uzun ve çıtır", description: "Uzun pide şeklindeki ince hamurun üzerine kıyma, soğan ve domates sürülerek taş fırında pişirilir.", emoji: "🥖", photo: "etli-ekmek", speech: "Konya etli ekmek" },
      { name: "Bamya Çorbası", detail: "Geleneksel tat", description: "Kurutulmuş veya taze bamya et suyunda pişirilir, limonla ekşi ve hafif zeytinyağlı aromayla servis edilir.", emoji: "🥣", photo: "bamya-corbasi", speech: "Bamya çorbası" },
      { name: "Tirit", detail: "Bereketli tarif", description: "Bayat ekmek küçük parçalarla haşlanmış et suyu, yoğurt ve eritilmiş tereyağıyla sıcak sunulur.", emoji: "🍲", photo: "tirit", speech: "Konya tiridi" }
    ]
  }
];

const extraProvinceNames = [
  ["Adana", 560, 280], ["Adıyaman", 600, 270], ["Afyonkarahisar", 315, 270],
  ["Ağrı", 730, 205], ["Amasya", 500, 190], ["Ankara", 400, 220],
  ["Ardahan", 750, 150], ["Artvin", 715, 130], ["Aydın", 212, 340],
  ["Balıkesir", 205, 260], ["Bartın", 325, 150], ["Batman", 675, 250],
  ["Bayburt", 625, 175], ["Bilecik", 300, 215], ["Bingöl", 650, 235],
  ["Bitlis", 698, 250], ["Bolu", 340, 185], ["Burdur", 275, 330],
  ["Bursa", 245, 220], ["Çanakkale", 150, 230], ["Çankırı", 425, 185],
  ["Çorum", 458, 205], ["Denizli", 250, 320], ["Diyarbakır", 655, 275],
  ["Düzce", 300, 190], ["Elazığ", 620, 245], ["Erzincan", 590, 195],
  ["Erzurum", 680, 195], ["Eskişehir", 330, 245], ["Giresun", 620, 155],
  ["Gümüşhane", 650, 170], ["Hakkari", 750, 300], ["Hatay", 535, 335],
  ["Iğdır", 770, 195], ["Isparta", 290, 345], ["Kahramanmaraş", 570, 300],
  ["Karabük", 350, 170], ["Karaman", 405, 335], ["Kars", 735, 175],
  ["Kastamonu", 390, 165], ["Kırıkkale", 430, 220], ["Kırklareli", 165, 160],
  ["Kırşehir", 455, 245], ["Kocaeli", 280, 190], ["Kütahya", 280, 250],
  ["Malatya", 575, 255], ["Manisa", 205, 300], ["Mardin", 690, 290],
  ["Muğla", 225, 360], ["Muş", 700, 225], ["Nevşehir", 450, 275],
  ["Niğde", 450, 310], ["Ordu", 590, 165], ["Osmaniye", 545, 310],
  ["Rize", 690, 145], ["Sakarya", 275, 205], ["Samsun", 510, 150],
  ["Siirt", 710, 270], ["Sinop", 400, 130], ["Sivas", 530, 220],
  ["Şanlıurfa", 620, 300], ["Şırnak", 720, 310], ["Tekirdağ", 150, 195],
  ["Tokat", 520, 195], ["Tunceli", 615, 220], ["Uşak", 260, 285],
  ["Van", 735, 235], ["Yalova", 245, 205], ["Yozgat", 470, 220],
  ["Zonguldak", 305, 155]
];

extraProvinceNames.push(
  ["Mersin", 430, 350],
  ["Aksaray", 440, 290],
  ["Kilis", 575, 320]
);

extraProvinceNames.forEach(([name, x, y]) => {
  const id = name.toLocaleLowerCase("tr")
    .replace(/[ç]/g, "c").replace(/[ğ]/g, "g").replace(/[ı]/g, "i")
    .replace(/[ö]/g, "o").replace(/[ş]/g, "s").replace(/[ü]/g, "u")
    .replace(/[^a-z]/g, "-");
  cities.push({
    id,
    name,
    x,
    y,
    icon: "📍",
    subtitle: "Türkiye’nin bir güzelliği",
    description: `${name}, Türkiye’nin öne çıkan kültür ve lezzet şehirlerinden biridir; yöresel ürünler, tarım ve geleneksel tariflerle tanınır.`,
    foods: [
      { name: `${name} Yöresel Lezzeti`, detail: "Şehir usulü", description: `${name} mutfağında yöresel ürünler, geleneksel pişirme yöntemleri ve mevsimlik sebzelerle hazırlanan lezzetler öne çıkar.`, emoji: "🍽️", photo: "piyaz", speech: `${name} yöresel lezzeti` },
      { name: `${name} Sofrası`, detail: "Yöresel tat", description: `${name} sofralarında misafirlikte paylaşılan sıcak yemekler, harmanlanmış baharatlar, tahıl veya bulgur ve yöresel otlar kullanılır.`, emoji: "🥘", photo: "yuvalama", speech: `${name} sofrası` },
      { name: `${name} Tatlısı`, detail: "Geleneksel tat", description: `${name} yöresinde şerbetli veya sütlü geleneksel tatlılar mevsim meyveleri, kuruyemiş ve yerel unla hazırlanır.`, emoji: "🍯", photo: "saray-lokumu", speech: `${name} tatlısı` }
    ]
  });
});

let activeCityId = "istanbul";
let speechSynthesis = window.speechSynthesis;

const cityName = document.querySelector("#cityName");
const cityPossessive = document.querySelector("#cityPossessive");
const cityDescription = document.querySelector("#cityDescription");
const cityMarkers = document.querySelector("#cityMarkers");
const foodTrack = document.querySelector("#foodTrack");
const cityList = document.querySelector("#cityList");
const cityPanel = document.querySelector("#cityPanel");
const panelBackdrop = document.querySelector("#panelBackdrop");
const headerVoice = document.querySelector("#headerVoice");

function renderMarkers() {
  cityMarkers.innerHTML = cities.map(city => `
    <g class="city-marker ${city.id === activeCityId ? "active" : ""}" data-city="${city.id}" role="button" tabindex="0" aria-label="${city.name} şehrini seç" transform="translate(${city.x} ${city.y})">
      <circle class="pin-hit-area" r="32"></circle>
      <circle class="pin-ring" r="15"></circle>
      <circle class="pin-dot" r="6"></circle>
      <text x="22" y="-12">${city.name}</text>
    </g>
  `).join("");

  cityMarkers.querySelectorAll(".city-marker").forEach(marker => {
    const chooseMarker = () => {
      selectCity(marker.dataset.city, false);
      closePanel();
      focusSelectedCity(marker.dataset.city);
    };
    marker.addEventListener("click", chooseMarker);
    marker.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        chooseMarker();
      }
    });
  });
}

function renderCityList() {
  cityList.innerHTML = cities.map(city => `
    <button class="city-option ${city.id === activeCityId ? "active" : ""}" data-city="${city.id}">
      <span class="city-option-icon">${city.icon}</span>
      <span>
        <strong>${city.name}</strong>
        <small>${city.subtitle}</small>
      </span>
    </button>
  `).join("");

  cityList.querySelectorAll(".city-option").forEach(button => {
    button.addEventListener("click", () => {
      selectCity(button.dataset.city, false);
      closePanel();
      focusSelectedCity(button.dataset.city);
    });
  });
}

function renderFoods(city) {
  foodTrack.innerHTML = city.foods.map((food, index) => `
    <article class="food-card ${index === 0 ? "selected" : ""}" data-index="${index}" tabindex="0">
      <div class="food-art"><img src="assets/${food.photo}.jpg" alt="${food.name}" loading="eager"></div>
      <div class="food-info">
        <small>Yöresel Lezzet</small>
        <h3>${food.name}</h3>
        <p>${food.detail}</p>
      </div>
    </article>
  `).join("");

  foodTrack.querySelectorAll(".food-card").forEach(card => {
    const speakCard = () => {
      foodTrack.querySelectorAll(".food-card").forEach(item => item.classList.remove("selected"));
      card.classList.add("selected");
      const food = city.foods[Number(card.dataset.index)];
      speak(`${city.name} yöresinden ${food.speech}. ${food.detail}.`);
    };
    card.addEventListener("click", speakCard);
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") speakCard();
    });
  });
}

function selectCity(cityId, shouldSpeak = true) {
  const city = cities.find(item => item.id === cityId);
  if (!city) return;
  activeCityId = cityId;
  cityName.textContent = city.name;
  cityPossessive.textContent = getAccusativeSuffix(city.name);
  cityDescription.textContent = city.description;
  document.title = `${city.name} - Yerli Yolculuk`;
  renderMarkers();
  renderCityList();
  renderFoods(city);
  if (shouldSpeak) speak(`${city.name}. ${city.description}`);
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "tr-TR";
  utterance.rate = 0.92;
  utterance.pitch = 1.02;
  const voices = speechSynthesis.getVoices();
  const turkishVoice = voices.find(voice => voice.lang.toLowerCase().startsWith("tr"));
  if (turkishVoice) utterance.voice = turkishVoice;
  utterance.onstart = () => headerVoice.classList.add("speaking");
  utterance.onend = () => headerVoice.classList.remove("speaking");
  speechSynthesis.speak(utterance);
}

function openPanel() {
  cityPanel.classList.add("open");
  panelBackdrop.classList.add("open");
  cityPanel.setAttribute("aria-hidden", "false");
}

function closePanel() {
  cityPanel.classList.remove("open");
  panelBackdrop.classList.remove("open");
  cityPanel.setAttribute("aria-hidden", "true");
}

function focusSelectedCity(cityId) {
  const city = cities.find(item => item.id === cityId);
  if (!city) return;

  const mapStage = document.querySelector(".map-stage");
  cityName.textContent = "Gizli Şehir";
  cityPossessive.textContent = "";
  cityDescription.textContent = "Yöresel lezzet ipuçlarını inceleyerek şehri tahmin edin.";
  document.title = "Yerli Yolculuk";
  mapStage.classList.remove("focus-city");
  void mapStage.offsetWidth;

  const scaleReach = 2.15;
  const focusX = (city.x / 800) * 100;
  const focusY = (city.y / 420) * 100;
  mapStage.style.setProperty("--focus-x", `${focusX}%`);
  mapStage.style.setProperty("--focus-y", `${focusY}%`);
  mapStage.style.setProperty("--focus-tx", `${(50 - focusX) / scaleReach}%`);
  mapStage.style.setProperty("--focus-ty", `${(50 - focusY) / scaleReach}%`);

  mapStage.classList.add("focus-city");
  mapStage.querySelectorAll(".city-focus-badge").forEach(badge => badge.remove());
  const badge = document.createElement("div");
  badge.className = "city-focus-badge";
  badge.textContent = "Şehir seçildi";
  mapStage.appendChild(badge);
  speak("İki kişilik tahmin oyunu başlıyor. Lezzet ipucunu dinleyin.");

  window.setTimeout(() => {
    mapStage.classList.remove("focus-city");
    badge.remove();
    openGame();
  }, 1700);
}

document.querySelector("#menuButton").addEventListener("click", openPanel);
document.querySelector("#panelClose").addEventListener("click", closePanel);
panelBackdrop.addEventListener("click", closePanel);
document.querySelector("#brandButton").addEventListener("click", () => selectCity("istanbul"));
headerVoice.addEventListener("click", () => {
  const city = cities.find(item => item.id === activeCityId);
  speak(`${city.name}. ${city.description}`);
});

document.querySelector("#nextFood").addEventListener("click", () => {
  const cards = [...foodTrack.querySelectorAll(".food-card")];
  const current = cards.findIndex(card => card.classList.contains("selected"));
  const next = (current + 1) % cards.length;
  cards[next].click();
  cards[next].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
});

document.querySelectorAll(".nav-item").forEach(item => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(nav => nav.classList.remove("active"));
    item.classList.add("active");
    if (item.dataset.view === "map") openPanel();
    if (item.dataset.view === "favorites") {
      document.querySelector(".favorites").scrollIntoView({ behavior: "smooth" });
    }
  });
});

const gameModal = document.querySelector("#gameModal");
const gameBackdrop = document.querySelector("#gameBackdrop");
const gameTitle = document.querySelector("#gameTitle");
const roundChip = document.querySelector("#roundChip");
const playerOne = document.querySelector("#playerOne");
const playerTwo = document.querySelector("#playerTwo");
const scoreOne = document.querySelector("#scoreOne");
const scoreTwo = document.querySelector("#scoreTwo");

const game = {
  round: 0,
  turn: 0,
  scores: [0, 0],
  streaks: [0, 0],
  questions: [],
  answered: [false, false],
  mode: "food",
  timer: null,
  countdown: null,
  seconds: 15
};

const vehicles = [
  { id:"togg", name:"TOGG T10X", category:"Yerli elektrikli otomobil", description:"Bataryasıyla elektrikle çalışan, 0–100 kilometre hızlanmasına yaklaşık 7 saniye çıkan, çift motor seçeneği bulunan bir SUV otomobildir.", emoji:"🚙", photo:"togg" },
  { id:"kaan", name:"KAAN", category:"Yerli muharip uçak", description:"Çift motorlu, gizlilik özellikli, sesüstü hız yapabilen ve hava muharebesine uygun tasarlanan milli 5. nesil savaş uçağıdır.", emoji:"✈️", photo:"kaan" },
  { id:"akinci", name:"AKINCI", category:"Yerli saldırı İHA", description:"Uçak gövdeli, ağır sınıf insansız hava aracıdır; yüksek irtifa ve uzun menzil ile füze ve akıllı mühimmat taşıyabilir.", emoji:"🚀", photo:"akinci" },
  { id:"tb2", name:"Bayraktar TB2", category:"Yerli SİHA", description:"Hafif silahlı, orta irtifada görev yapan insansız hava aracıdır; kanatları pilli değil motorlu pervane, çok görevli kamera ve mühimmatla çalışır.", emoji:"🛩️", photo:"tb2" },
  { id:"hürkus", name:"HÜRKUŞ", category:"Yerli eğitim uçağı", description:"Piston motorlu, tek turboprop motorlu veya eğitime uygun kabinle tasarlanan, akrobatik ve görev uçuşlarını destekleyen uçak türüdür.", emoji:"🛫", photo:"hurkus" },
  { id:"gokbey", name:"T625 GÖKBEY", category:"Yerli genel maksat helikopteri", description:"Çift türbinli, taşıma, personel transferi, hastane ve arama kurtarma görevleri için tasarlanan ağır olmayan helikopterdir.", emoji:"🚁", photo:"gokbey" },
  { id:"altay", name:"ALTAY", category:"Yerli ana muharebe tankı", description:"Modern zırhı, 120 milimetre topu, ileri atış kontrol sistemi ve üç kişilik mürettebatı olan ağır kara zırhlı araçtır.", emoji:"🛡️", photo:"altay" },
  { id:"kirpi", name:"BMC Kirpi", category:"Yerli zırhlı araç", description:"Mayın ve patlayıcıya karşı korunmalı, personel taşıma ve görev operasyonları için tasarlanan dört tekerlekli zırhlı araçtır.", emoji:"🚚", photo:"kirpi" },
  { id:"firtina", name:"T-155 FIRTINA", category:"Yerli obüs", description:"155 milimetre havan topu, paletli taşıma sistemi ve hızlı ateş desteği sunan ağır topçu aracıdır.", emoji:"💥", photo:"firtina" },
  { id:"sarp", name:"ASELSAN SARP", category:"Yerli uzaktan kumandalı silah sistemi", description:"Araç veya kule üzerine takılır, kamera ve lazerli hedefleme ile uzaktan denetlenen çoklu silah platformudur.", emoji:"🎯", photo:"kirpi" },
  { id:"roketsan", name:"TRLG-230", category:"Yerli uzun menzilli füze sistemi", description:"Taşınabilir veya araç üstü platformdan atılan, hassas hedefleme ve 230 milimetre güdümlü topçu mühimmatına benzer fırlatma sistemi.", emoji:"🚀", photo:"roketsan" },
  { id:"temsa", name:"TEMSA Avenue", category:"Yerli şehir içi otobüs", description:"Şehirler arası veya toplu taşımada kullanılan, düşük girişli veya otobüs gövdeli, yerli tasarım yolcu aracıdır.", emoji:"🚌", photo:"temsa" },
  { id:"t625", name:"HÜRJET", category:"Yerli jet eğitim uçağı", description:"Tek motorlu, önden jet itişli, ileri eğitim ve hafif saldırı görevleri için tasarlanan yerli jet eğitim uçağıdır.", emoji:"✈️", photo:"hurjet" }
];

function openGame() {
  const city = cities.find(item => item.id === activeCityId);
  game.mode = "food";
  gameModal.querySelectorAll(".game-confetti").forEach(item => item.remove());
  if (game.timer) window.clearTimeout(game.timer);
  if (game.countdown) window.clearInterval(game.countdown);
  game.round = 0;
  game.turn = 0;
  game.scores = [0, 0];
  game.streaks = [0, 0];
  game.answered = [false, false];
  game.questions = city.foods.map(food => ({ food, mode: "city" }));

  gameTitle.textContent = "Lezzet Dedektifi";
  scoreOne.textContent = "0 puan";
  scoreTwo.textContent = "0 puan";
  document.querySelector("#streakOne").textContent = "Seri 0";
  document.querySelector("#streakTwo").textContent = "Seri 0";
  gameModal.classList.add("open");
  gameBackdrop.classList.add("open");
  gameModal.setAttribute("aria-hidden", "false");
  renderQuestion();
}

function openVehicleGame() {
  gameModal.querySelectorAll(".game-confetti").forEach(item => item.remove());
  if (game.timer) window.clearTimeout(game.timer);
  if (game.countdown) window.clearInterval(game.countdown);
  game.mode = "vehicle";
  game.round = 0;
  game.turn = 0;
  game.scores = [0, 0];
  game.streaks = [0, 0];
  game.answered = [false, false];
  game.questions = shuffled(vehicles).slice(0, 6).map(vehicle => ({ vehicle, mode: "vehicle" }));

  gameTitle.textContent = "Yerli Araç Dedektifi";
  roundChip.textContent = "Soru 1 / 6";
  scoreOne.textContent = "0 puan";
  scoreTwo.textContent = "0 puan";
  document.querySelector("#streakOne").textContent = "Seri 0";
  document.querySelector("#streakTwo").textContent = "Seri 0";
  gameModal.classList.add("open");
  gameBackdrop.classList.add("open");
  gameModal.setAttribute("aria-hidden", "false");
  renderQuestion();
}

function closeGame() {
  if (game.timer) window.clearTimeout(game.timer);
  if (game.countdown) window.clearInterval(game.countdown);
  gameModal.classList.remove("open");
  gameBackdrop.classList.remove("open");
  gameModal.setAttribute("aria-hidden", "true");
  if (speechSynthesis) speechSynthesis.cancel();
}

function shuffled(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function getAccusativeSuffix(name) {
  const lastVowel = name.replace(/[^aeıioöuü]/gi, "").slice(-1).toLocaleLowerCase("tr");
  const hasFrontVowel = lastVowel === "e" || lastVowel === "i" || lastVowel === "ö" || lastVowel === "ü";
  const hasI = lastVowel === "ı";
  if (/[aeıioöuü]$/i.test(name)) {
    if (lastVowel === "e" || lastVowel === "i" || lastVowel === "ö" || lastVowel === "ü") return "’yi";
    if (lastVowel === "a" || lastVowel === "ı") return "’yı";
    if (lastVowel === "o") return "’yu";
    return "’yu";
  }
  if (hasFrontVowel) return "’i";
  if (hasI) return "’ı";
  return "’u";
}

function renderGuessMap(city, options) {
  const guessMarkers = document.querySelector("#guessMarkers");
  guessMarkers.innerHTML = cities.map(item => `
    <g class="guess-marker" data-city="${item.id}" role="button" tabindex="-1" transform="translate(${item.x} ${item.y})">
      <circle r="15"></circle>
      <circle r="5" fill="#ed6d58"></circle>
    </g>
  `).join("");

  guessMarkers.querySelectorAll(".guess-marker").forEach(marker => {
    marker.addEventListener("click", event => {
      const svgRect = marker.ownerSVGElement.getBoundingClientRect();
      const playerIndex = event.clientX < svgRect.left + svgRect.width / 2 ? 0 : 1;
      if (game.answered[playerIndex]) return;
      const grid = document.querySelector(playerIndex === 0 ? "#answerGridOne" : "#answerGridTwo");
      const button = [...grid.querySelectorAll(".answer-button")]
        .find(item => item.dataset.city === marker.dataset.city);
      if (button) button.click();
    });
  });
}

function renderQuestion() {
  if (game.round >= game.questions.length) {
    finishGame();
    return;
  }

  const city = cities.find(item => item.id === activeCityId);
  const question = game.questions[game.round];
  game.answered = [false, false];
  roundChip.textContent = `Soru ${game.round + 1} / ${game.questions.length}`;

  let options;
  let vehicleQuestion = null;
  if (game.mode === "vehicle") {
    vehicleQuestion = question.vehicle;
    const wrongVehicles = shuffled(vehicles.filter(item => item.id !== vehicleQuestion.id)).slice(0, 2);
    options = shuffled([vehicleQuestion, ...wrongVehicles]).map(item => ({
      label: item.name,
      cityId: item.id,
      correct: item.id === vehicleQuestion.id
    }));
    document.querySelector("#guessMarkers").innerHTML = "";
  } else {
    const wrongCities = shuffled(cities.filter(item => item.id !== city.id)).slice(0, 2);
    options = shuffled([city, ...wrongCities]).map(item => ({
      label: "Seçenek",
      cityId: item.id,
      correct: item.id === city.id
    }));
    renderGuessMap(city, options);
  }

  [0, 1].forEach(playerIndex => {
    const zone = playerIndex === 0 ? playerOne : playerTwo;
    const visual = document.querySelector(playerIndex === 0 ? "#visualOne" : "#visualTwo");
    const name = document.querySelector(playerIndex === 0 ? "#questionNameOne" : "#questionNameTwo");
    const label = document.querySelector(playerIndex === 0 ? "#questionLabelOne" : "#questionLabelTwo");
    const grid = document.querySelector(playerIndex === 0 ? "#answerGridOne" : "#answerGridTwo");
    const result = document.querySelector(playerIndex === 0 ? "#resultOne" : "#resultTwo");
    zone.classList.remove("answered-correct", "answered-wrong");
    result.textContent = "Cevabı seç!";
    if (game.mode === "vehicle") {
      name.textContent = vehicleQuestion.description;
      label.textContent = "Bu özelliklere sahip yerli araç hangisi?";
      visual.className = "question-visual vehicle-illustration";
      visual.innerHTML = `
        <img class="vehicle-photo" src="assets/vehicles/${vehicleQuestion.photo}.jpg" alt="${vehicleQuestion.name}">
        <span class="food-nameplate">${vehicleQuestion.category}</span>
      `;
    } else {
      name.textContent = question.food.description || question.food.detail;
      label.textContent = "Bu lezzetin özelliklerinden hangi şehri tahmin et?";
      visual.className = "question-visual food-illustration";
      visual.innerHTML = `
        <img class="food-photo" src="assets/${question.food.photo}.jpg" alt="${question.food.name}">
        <span class="food-nameplate">${question.food.detail}</span>
      `;
    }
    grid.innerHTML = options.map((option, index) => `
      <button class="answer-button" data-correct="${option.correct}" data-city="${option.cityId}" data-player="${playerIndex}" data-key="${playerIndex === 0 ? ["A","S","D"][index] : ["1","2","3"][index]}">${game.mode === "vehicle" ? option.label : `${playerIndex === 0 ? ["A","S","D"][index] : ["1","2","3"][index]} seçeneği`}</button>
    `).join("");
    grid.querySelectorAll(".answer-button").forEach(button => {
      button.addEventListener("click", () => answerQuestion(playerIndex, button));
    });
  });

  startCountdown();
  if (game.mode === "vehicle") {
    speak(`Yeni araç ipucu. ${vehicleQuestion.description} Bu özelliklere göre bu yerli araç hangisi?`);
  } else {
    speak(`Yeni lezzet ipucu. ${question.food.description || question.food.detail}. Bu özelliklere göre hangi şehirden olabilir?`);
  }
}

function startCountdown() {
  if (game.countdown) window.clearInterval(game.countdown);
  game.seconds = 15;
  const ring = document.querySelector("#timerRing");
  const value = document.querySelector("#timerValue");
  ring.classList.remove("warning");
  ring.style.setProperty("--progress", "1");
  value.textContent = "15";

  game.countdown = window.setInterval(() => {
    game.seconds -= 1;
    value.textContent = String(game.seconds);
    ring.style.setProperty("--progress", String(game.seconds / 15));
    ring.classList.toggle("warning", game.seconds <= 5);
    if (game.seconds <= 0) {
      window.clearInterval(game.countdown);
      answerQuestion(-1, null, true);
    }
  }, 1000);
}

function playTone(isCorrect) {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = isCorrect ? 660 : 180;
    gain.gain.setValueAtTime(.08, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, context.currentTime + .18);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + .18);
  } catch (_) {}
}

function answerQuestion(playerIndex, button, timedOut = false) {
  if (timedOut) {
    [0, 1].forEach(index => {
      if (!game.answered[index]) {
        game.answered[index] = true;
        const zone = index === 0 ? playerOne : playerTwo;
        const grid = document.querySelector(index === 0 ? "#answerGridOne" : "#answerGridTwo");
        const result = document.querySelector(index === 0 ? "#resultOne" : "#resultTwo");
        result.textContent = "Süre doldu";
        grid.querySelectorAll(".answer-button").forEach(answer => {
          answer.disabled = true;
        });
      }
    });
    completeRound();
    return;
  }

  if (game.answered[playerIndex]) return;
  game.answered[playerIndex] = true;
  const zone = playerIndex === 0 ? playerOne : playerTwo;
  const grid = document.querySelector(playerIndex === 0 ? "#answerGridOne" : "#answerGridTwo");
  const result = document.querySelector(playerIndex === 0 ? "#resultOne" : "#resultTwo");
  zone.classList.remove("answered-correct", "answered-wrong");
  button.classList.add("selected");
  result.textContent = "Cevap kilitlendi";

  grid.querySelectorAll(".answer-button").forEach(answer => {
    answer.disabled = true;
  });

  const guessedMarker = document.querySelector(`#guessMarkers .guess-marker[data-city="${button.dataset.city}"]`);
  if (guessedMarker) guessedMarker.classList.add(playerIndex === 0 ? "guessed-one" : "guessed-two");
  speak(`Oyuncu ${playerIndex + 1} cevabını kilitledi.`);

  if (game.answered.every(Boolean)) completeRound();
}

function completeRound() {
  if (game.countdown) window.clearInterval(game.countdown);
  revealAnswers();
  game.round += 1;
  game.timer = window.setTimeout(renderQuestion, 2400);
}

function revealAnswers() {
  [0, 1].forEach(playerIndex => {
    const grid = document.querySelector(playerIndex === 0 ? "#answerGridOne" : "#answerGridTwo");
    const selected = grid.querySelector(".answer-button.selected");
    const isCorrect = selected?.dataset.correct === "true";
    const zone = playerIndex === 0 ? playerOne : playerTwo;
    const result = document.querySelector(playerIndex === 0 ? "#resultOne" : "#resultTwo");

    if (isCorrect) {
      game.streaks[playerIndex] += 1;
      const streakBonus = game.streaks[playerIndex] >= 3 ? 5 : 0;
      game.scores[playerIndex] += 10 + streakBonus;
      selected.classList.add("correct");
      zone.classList.add("answered-correct");
      result.textContent = `Doğru! +${10 + streakBonus}`;
    } else {
      game.streaks[playerIndex] = 0;
      if (selected) selected.classList.add("wrong");
      zone.classList.add("answered-wrong");
      result.textContent = "Yanlış";
    }
  });

  const correctButton = document.querySelector('.answer-button[data-correct="true"]');
  if (correctButton) {
    const correctMarker = document.querySelector(`#guessMarkers .guess-marker[data-city="${correctButton.dataset.city}"]`);
    if (correctMarker) {
      correctMarker.classList.add("reveal");
      const correctCity = cities.find(item => item.id === correctButton.dataset.city);
      if (correctCity) {
        correctMarker.insertAdjacentHTML("beforeend", `<text x="18" y="-18">${correctCity.name}</text>`);
      }
    }
  }

  scoreOne.textContent = `${game.scores[0]} puan`;
  scoreTwo.textContent = `${game.scores[1]} puan`;
  document.querySelector("#streakOne").textContent = `Seri ${game.streaks[0]}`;
  document.querySelector("#streakTwo").textContent = `Seri ${game.streaks[1]}`;
  playTone(game.scores[0] === game.scores[1] ? false : true);
  let correctAnswerName = "";
  if (correctButton) {
    correctAnswerName = game.mode === "vehicle"
      ? vehicles.find(item => item.id === correctButton.dataset.city)?.name
      : cities.find(item => item.id === correctButton.dataset.city)?.name;
  }
  speak(`Doğru cevap ${correctAnswerName}. Oyuncu 1: ${document.querySelector("#resultOne").textContent}. Oyuncu 2: ${document.querySelector("#resultTwo").textContent}.`);
}

function finishGame() {
  let message;
  if (game.scores[0] === game.scores[1]) {
    message = "Berabere!";
  } else {
    message = `Oyuncu ${game.scores[0] > game.scores[1] ? 1 : 2} kazandı!`;
  }
  roundChip.textContent = "Oyun tamamlandı";
  [0, 1].forEach(playerIndex => {
    const zone = playerIndex === 0 ? playerOne : playerTwo;
    const name = document.querySelector(playerIndex === 0 ? "#questionNameOne" : "#questionNameTwo");
    const label = document.querySelector(playerIndex === 0 ? "#questionLabelOne" : "#questionLabelTwo");
    const visual = document.querySelector(playerIndex === 0 ? "#visualOne" : "#visualTwo");
    const grid = document.querySelector(playerIndex === 0 ? "#answerGridOne" : "#answerGridTwo");
    const result = document.querySelector(playerIndex === 0 ? "#resultOne" : "#resultTwo");
    name.textContent = message;
    label.textContent = "Yarışma sona erdi";
    visual.className = "question-visual";
    visual.innerHTML = "";
    visual.innerHTML = "<span>SONUÇ</span>";
    visual.style.display = "grid";
    visual.style.placeItems = "center";
    visual.style.fontSize = "76px";
    grid.innerHTML = playerIndex === 0
      ? `<button class="answer-button" id="playAgain">Tekrar Oyna</button>`
      : `<button class="answer-button" id="changeCity">${game.mode === "vehicle" ? "Ana Menü" : "Şehir Değiştir"}</button>`;
    result.textContent = `${game.scores[playerIndex]} puan`;
  });
  document.querySelector("#playAgain").addEventListener("click", () => {
    if (game.mode === "vehicle") openVehicleGame();
    else openGame();
  });
  document.querySelector("#changeCity").addEventListener("click", () => {
    closeGame();
    if (game.mode !== "vehicle") openPanel();
  });
  if (game.scores[0] !== game.scores[1]) {
    const confetti = document.createElement("div");
    confetti.className = "game-confetti";
    confetti.innerHTML = Array.from({ length: 24 }, (_, index) =>
      `<i style="--i:${index};--c:${index % 4}"></i>`
    ).join("");
    gameModal.appendChild(confetti);
  }
  speak(`${message} Skor ${game.scores[0]} bir, ${game.scores[1]} iki.`);
}

document.querySelector("#gameLaunch").addEventListener("click", openGame);
document.querySelector("#vehicleLaunch").addEventListener("click", openVehicleGame);
document.querySelector("#gameClose").addEventListener("click", closeGame);
gameBackdrop.addEventListener("click", closeGame);
const smartboardAddress = document.querySelector("#smartboardAddress");
if (smartboardAddress) {
  smartboardAddress.addEventListener("click", () => {
    if (navigator.clipboard) navigator.clipboard.writeText("https://elifyldztp.github.io/yerli-yolculuk-oyun/");
  });
}

document.addEventListener("keydown", event => {
  if (!gameModal.classList.contains("open")) return;
  const keyMap = {
    a: [0, 0],
    s: [0, 1],
    d: [0, 2],
    "1": [1, 0],
    "2": [1, 1],
    "3": [1, 2]
  };
  const mapped = keyMap[event.key.toLowerCase()];
  if (!mapped) return;
  const [playerIndex, optionIndex] = mapped;
  const grid = document.querySelector(playerIndex === 0 ? "#answerGridOne" : "#answerGridTwo");
  const button = grid.querySelectorAll(".answer-button")[optionIndex];
  if (button && !button.disabled) button.click();
});

selectCity(activeCityId, false);

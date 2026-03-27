// app.js
const QUESTIONS = [
  { text: "Jalan pertama kita kemana?", options: ["Kowok", "Amboja", "Grand Indonesia", "Ngobak"], correct: 2 },
  { text: "Tempat makan favorit kita berdua", options: ["Pecel ayam Galaxy", "Imperial Kitchen Amboja", "Bakmi YeYe Kemang Pratama", "Seirock-ya MKG"], correct: 3 },
  { text: "Siapa di antara kita yang paling rajin minta maaf?", options: ["Aurell", "Ferrel"], correct: 0 },
  { text: "Kegiatan yang bakal kita lakuin pas aku pulang?", options: ["Peluk 10 jam", "Ciuman 10 jam", "Bikin LEGO", "Makan Seirock-ya MKG", "SEMUANYAAAAAA"], correct: 4 },
  { text: "Kalo kita berdua spawn di dua tempat random berbeda, dan kita harus ketemu tanpa komunikasi, kita bakal ketemu dimana?", options: ["MKG", "Grand Galaxy Park", "MHT", "Alfamart Cipinang Muara 3"], correct: 2 },
  { text: "Seberapa sayang aku ke kamu dari 1-10?", options: ["-1", "sesayang kamu + 1", "9", "12943923942349239423423"], correct: 1 },
  { text: "Kamu siap buat 100 tahun kedepan bareng aku?", options: ["Iya", "Iyaaaaa", "AAAAA IYAAAAA :]", "heeh"], correct: 3 }
];

const EVENTS = [
  { title: "Kontak Pertama", date: "Juli 2024", desc: "The moment that changed everything.", 
    para: "Bro Aurellllll bisa ke gedbun ga yaaaa. Huft, untung kamu jawab \"halo kak ferrel, siap bisa kakk\". Kalo ngga, gajadi jadian dah tuh (becanda sayang). \
    Aku langsung muji kamu cakep banget tapi belum berani ngomongnya, jadi salting muji sepatu AF1 kamu deh padahal aku gasuka yahahhahahayyuuk. Cie dibocorin fix masuk akad sama calon pacar hihi.", 
    images: ["./images/1.jpg"] },
  { title: "Move Pertama", date: "November 2024", desc: "Canggung, malu-malu, ngehindar, \"ah sudahlah dia gamau sama gw\".", 
    para: "Nopis bilang richeesenya masih ada sisa woiiii, tanya Aurell gih. \"Yaelaa emang harus first move sekarang banget pis.\" Tapi gatau kenapa aku pengen chat kamu tiba-tiba, terus hoki \
    richeesenya masih ada sisa. Yaudah gas dehh biar ada komunikasi sama kamu. Awalnya kamu slowresp terus aku makin pesimis kan, EH ditambah pas ngambil kenapa ada yang ngumpet di belakang Kezia ya... \"kayaknya emang dia risih sama gw....\"", 
    images: ["./images/2.png"] },
  { title: "Foto Bareng Pertama WOWOWOWWOOWOW", date: "Desember 2024", desc: "Akhirnya punya foto berdua.", 
    para: "Inget ga waktu TWW aku tumpahin kamu pake air HAHAHAH. Jujur aku malu-malu soalnya kamu ngumpul bareng temen kamu terus. \
    Tapi aku jadi berani karena dipaksa Galuh terus ditai-tai in Andra juga. Selesai TWW aku liat orang-orang pada foto bareng. Heumm aku nyari kamu ko gaada di lapjo, terus TIBA TIBA \
    Kezia teriak \"AURELL!!!!\" KENCENG BANGET terus orang pada ngeliat ke arah aku sama Kezia. Yeay berhasil fotoo walaupun akunya jelek banget rambutnya ketiup angin...", 
    images: ["./images/3.png", "./images/3-1.png", "./images/3-2.png"] },
  { title: "Jalan Pertama", date: "Desember 2024", desc: "Humm... \"apakah gw harus udahin di sini\".", 
    para: "Gabisa bohong, ini kesan jalan pertama yang jelek banget beb... kamu gamau open topic, kamu diem doang, udah gitu aku excited sendiri. Yang makin bikin ilfeel, \
    pas kita ke mobil mau pindah dari GI karna gada photobooth, kamu hampir duduk di belakang, ngebiarin aku jadi sopir kamu gitu? ckckck. Saking gakuatnya excited sendiri, aku \
    ampe ngajak orang lain di jalan pertama kita supaya ga diem doang. Bahkan pas di sbux kota Bintang kamu tetep liatin hp gada abisnya sampe Kezia sendiri gatel sama kamu. \
    Selesai nganter kamu pulang yang bahkan kamu cuma diem ditanya rumahnya dimana terus aku juga bingung ini mau dianter kemana, aku nganter Nopis. Di jalan aku sempet nangis \
    karena aku kecewa parah... untungnya sih pas pulang kamu minta maaf long text (anw long text pertamaa!!!!).", 
    images: ["./images/4.png"] },
  { title: "SALTINGGGGG", date: "Januari 2025", desc: "tapi ternyata akunya yang geer...", 
    para: "WEEEEE kenapa ada \"love you\" NYAAAAAAAA WADUHDUHDUHDUHUDHHDUDUHD MASA UDAH LOVEYOU AJA SIIII. \
    Ternyata LINE kalo kirim emoji ngeliatinnya di notif bukan gambar emojinya, tapi tagnya. Hadeh LINE LINE. ", 
    images: ["./images/5.png"] },
  { title: "Transisi Habit", date: "Januari 2025", desc: "aurellia sent you a message", 
    para: "Setelah insiden GI, kamu jadi lebih open sama aku, jadi lebih sering buka topik juga. Lebih-lebihnya, kamu keliatan excited kalo lagi ngobrol. \
    Hidup aku mulai berubah pelan-pelan. HP aku selalu geter + dipenuhin message kamu. Tiap aku lagi belajar, beli makan, bahkan pas tidur pernah kebangun karena notif kamu. Kadang aku suka ketipu sama notif geter yang ternyata bukan kamu yang chat. Makannya \
    sampe sekarang aku bedain notif kamu hehe. Jadi setiap kamu chat, bunyinya bunyi siul. Temen-temen aku notice sekarang HP ferrel ada alarm tiap 30 menit hihi.", 
    images: ["./images/6.png"] },
  { title: "Kesempatan dalam Kesempitan", date: "Januari 2025", desc: "Hadeh Ferrel Ferrel.", 
    para: "Aku mikirnya agak kecepetan (sama malu juga sih hehe) buat ngomong \"aku-kamu\" jadi aku pura-pura chat jadi anak Open House biar bisa ngomong \"aku-kamu\" sama orang yang aku suka ini hehe. \
    Tapi jangan lupain fakta kalo pada akhirnya aku yang mulai ngomong \"aku-kamu\" duluan!!! mana berani kamu 😒", 
    images: ["./images/7.png", "./images/7-5.jpg"] },
  { title: "WA, IMES, apa LINE hmm...", date: "Januari 2025", desc: "Chat kamu dimana yaaa...", 
    para: "Inget gak, kita pernah gonta ganti app chat soalnya bingung enakan dimana. Aku gamau di WA karena pasti tenggelem. Aku juga gamau di imes soalnya \
    intefacenya jelek banget pusingg :( DANN akhirnya nyampe di LINE deh, terus Nopis malah nuduh ngikut-ngikut. YEEE gapeduli YEEE.", 
    images: ["./images/8.png"] },
  { title: "Kode", date: "Januari 2025", desc: "Iseng-iseng berhadiah.", 
    para: "Yaela boyyyyyy dikira aku beneran tidur kaliya HAHAHAHHAHA. Aku cuma pengen dicall kali sama kamuuu. Ini \
    pertama kali aku minta dicall kamu buat bangunin tidur. Kedepannya kamu ngikutin aku huh. Sekarang kamu mulu minta dibangunin (aku juga sih hehe).", 
    images: ["./images/9.png", "./images/9-5.png"] },
  { title: "New Support System", date: "Februari 2025", desc: "Udah berani ngajak jalan nich.", 
    para: "Tebaakkkk, siapa yang abis Open House malah cabut ke Amboja bareng calon pacarnyaaaa!!! Siapa lagi kalo bukan kamuuu. Hihi abis OH kita photobooth dulu \
    jujur aku masih malu-malu sih diliatin orang heheh tapi gapapa kata Nayra sama Arfan gasssss. Malemnya aku traktir kamu mam di kafe deh terus abistu pulangnya mau naik gocar tapi \
    karena gaketemu ketemu, jadinya aku pesenin goride satu satu HAHAHHAHA.", 
    images: ["./images/10.jpg", "./images/10-2.jpg", "./images/10-3.jpg", "./images/10-4.jpg"] },
  { title: "Valentine Pertama", date: "Februari 2025", desc: "Woi baru deket 2 bulan udah tau aja aku suka apa.", 
    para: "Aku nyari boneka gede biar kamu bisa peluk peluk ga ketemu yang cocok terus jadinya aku vidcall ojan karena dia nemu toko boneka bagus. \
    Akhirnya aku pilih yang pink soalnya kamu auranya pink banget hehe. In return kamu kasih aku sbux coklat sama BUENO WOYYYY. Oiya, pas ngasih nya kamu malu-malu sama buru-buru banget \
    karena lagi rapat sih katanya. Terus aku nanya \"do you want to be my valentine\" terus kamu udah pergi duluan ngebelakangin aku... untung kamu jawab iya. Saking senengnya, kamu inget kan aku ampe \
    simpen cup sbuxnya AHAHAHAHAH terus mam buenonya pelan-pelan. Terus sedih dikit juga pas kamu valentine slowresp sama ga ngobrol sama aku karena sibuk ngurusin danusan udah gitu dikasih keychain yang rusak lagi \
    terus malah Kezia yang ngurusin. Yaudah gapapa kamu belajar atur prioritas kan? karena aku orang baru di hidup kamu...", 
    images: ["./images/11.png", "./images/11-2.png", "./images/11-3.png", "./images/11-4.png"] },
  { title: "Mama Aurell", date: "Februari 2025", desc: "Diremehin nih 😤.", 
    para: "Dichat mama kamu wow malu dia tau aku beliin boneka jumboooo. Ngobrol, ngobrol, ngobrol terus tiba tiba bahas aku dikit lagi mau lulus. \
    Tch diremehin katanya gimana kalo udah lulus gabisa ketemu Aurell, TCHHHH. LIAT NI BOSSS SEKARANGGGG!!!!", 
    images: ["./images/12.jpg", "./images/12-2.jpg", "./images/12-3.jpg"] },
  { title: "Inisiatif PAP Pertama", date: "Februari 2025", desc: "JINGKRAK JINGKRAK GUAAA.", 
    para: "AKHIRNYAA DAPET PAP CAKEP BANGET CUYYYYYYYYY. Kamu lagi jalan sama temen kamu aku lupa namanya terus tiba tiba ngepap gitu aduh aku seneng banget \
    ya Allahhhhh.... cakep bangetttt, terus kamu pake hand sanitizer yang aku beliin pas kita ke GI HAHAHAHHAHAHAHAH lucunya calon pacar akuuuuu.", 
    images: ["./images/13.jpg"] },
  { title: "JADIAN", date: "Maret 2025", desc: "HAYOLO.", 
    para: "LOHLOHLOHHHH MULUT AKU TIBA TIBA GERAK SENDIRIIIII!!! aku mutusin buat nembak kamu karena momennya lagi pas banget lagu jazz yang liriknya ada kayak \
    \"L is for the way you look, O is ....\" HAHAHAHAHHA yeayyyy tiba tiba banget untung kamu langsung iyainnn wadawww. Tapi kamu iyainnya cuek banget huh. Taugasi sebenernya \
    rencananya aku mau nembak kamu setelah puasa eh tapi mumpung momennya bagus wkwk. Makasih sayang udah nerima aku jadi pacar kamu yang pertama!! Cie pacaran udah gede. OIYA \
    pulangnya aku udah berani megang tangan kamu terus aku cium cium yeee hihi, tapi aku belum berani panggil sayang huh.", 
    images: ["./images/14.jpg", "./images/14-2.jpg", "./images/14-3.jpg"] },  
  { title: "Endless Love", date: "Maret 2075", desc: "A lifetime ahead.", 
    para: "Aurell, if I could go back and find you again in every version of my life, I would. Happy first anniversary darling. I love you today, tomorrow, and forever.", 
    images: ["./images/15.jpg", "./images/15-2.jpg", "./images/15-3.jpg", "./images/15-4.jpg"] },
  { title: "To be continued", date: "∞", desc: "-", 
    para: "See you next year for more recap!", 
    images: ["./images/1000.jpg"] }
];

let currentQ = 0, responses = [], correctCount = 0, selectedOption = null;
let zoomScale = 1.5, scrollY_r = 0, targetScroll = 0, maxScroll_r = 0, rafId = null, roadBuilt = false;

function transition(cb) {
  const curtain = document.getElementById('curtain');
  curtain.classList.add('closing');
  setTimeout(() => { cb(); curtain.classList.remove('closing'); }, 400);
}

function showScene(id) {
  document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

document.getElementById('start-btn').addEventListener('click', () => {
  currentQ = 0; responses = []; correctCount = 0; selectedOption = null;
  transition(() => { showScene('scene-quiz'); buildProgressBar(); setQuizQuestion(); });
});

function buildProgressBar() {
  const bar = document.getElementById('quiz-progress');
  bar.innerHTML = '';
  QUESTIONS.forEach((_, i) => {
    const pip = document.createElement('div');
    pip.className = 'quiz-pip' + (i < currentQ ? ' done' : i === currentQ ? ' active' : '');
    bar.appendChild(pip);
  });
}

function setQuizQuestion() {
  document.getElementById('quiz-qnum').textContent = `Question ${currentQ + 1} of ${QUESTIONS.length}`;
  document.getElementById('quiz-question').textContent = QUESTIONS[currentQ].text;
  const optsDiv = document.getElementById('quiz-options');
  optsDiv.innerHTML = '';
  const KEYS = ['A','B','C','D'];
  QUESTIONS[currentQ].options.forEach((opt, idx) => {
    const btn = document.createElement('div');
    btn.className = 'quiz-option';
    btn.dataset.idx = idx;

    // Key badge
    const key = document.createElement('span');
    key.className = 'opt-key';
    key.textContent = KEYS[idx];
    btn.appendChild(key);

    // Letter-by-letter text
    const textWrap = document.createElement('span');
    textWrap.className = 'opt-text';
    [...opt].forEach((ch, ci) => {
      const span = document.createElement('span');
      span.className = 'opt-letter';
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      span.style.animationDelay = (ci * 0.035) + 's';
      textWrap.appendChild(span);
    });
    btn.appendChild(textWrap);

    btn.addEventListener('click', () => {
      document.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
      btn.classList.add('selected');
      selectedOption = idx;
    });

    // Re-trigger wave on each hover entry
    btn.addEventListener('mouseenter', () => {
      btn.querySelectorAll('.opt-letter').forEach((l, ci) => {
        l.style.animation = 'none';
        void l.offsetWidth;
        l.style.animation = '';
        l.style.animationDelay = (ci * 0.03) + 's';
      });
    });

    optsDiv.appendChild(btn);
  });
  selectedOption = null;
}

function nextQuestion() {
  if (selectedOption === null) { alert('Please select an answer!'); return; }
  const isCorrect = (selectedOption === QUESTIONS[currentQ].correct);
  responses.push({ question: QUESTIONS[currentQ].text, answer: QUESTIONS[currentQ].options[selectedOption], correct: isCorrect });
  if (isCorrect) correctCount++;
  if (currentQ < QUESTIONS.length - 1) {
    currentQ++;
    buildProgressBar();
    setQuizQuestion();
  } else {
    transition(() => { showScene('scene-score'); showScore(); });
  }
}

document.getElementById('quiz-next-btn').addEventListener('click', nextQuestion);
document.getElementById('quiz-back-btn').addEventListener('click', () => transition(() => showScene('scene-dashboard')));

function showScore() {
  document.getElementById('score-num').textContent = correctCount;
  document.getElementById('score-denom').textContent = `/${QUESTIONS.length}`;
  const labels = ["Keep studying", "Getting there", "Not bad", "You know us well", "Almost perfect!", "Perfect! You know me"];
  document.getElementById('score-label').textContent = labels[Math.min(correctCount, labels.length - 1)];
  const review = document.getElementById('score-review');
  review.innerHTML = '';
  responses.forEach(r => {
    const row = document.createElement('div');
    row.className = 'score-row ' + (r.correct ? 'score-row-correct' : 'score-row-wrong');
    row.innerHTML = `<span>${r.correct ? '✓' : '✗'}</span><span><span class="score-row-q">${r.question}</span> "<span class="score-row-a">${r.answer}</span>"</span>`;
    review.appendChild(row);
  });
}

document.getElementById('score-continue-btn').addEventListener('click', () => {
  transition(() => { showScene('scene-ai'); callAI(); });
});

async function callAI() {
  const para = document.getElementById('ai-para');
  document.getElementById('ai-loading').style.display = 'none';
  para.style.display = '';
  para.innerHTML = "Thank you for letting me be your first love, your boyfriend, your best friend. Every twist and turn we've been through made us who we are: Ferrel who can handle his words and Aurell who can follow Ferrel's weird wants. \
              <br><br> I'm grateful I met you. I'm grateful I chose you. I'm grateful I moved first, before anyone else had the chance. I never thought I'd be someone who could make long distance work, but here we are, still standing. \
              <br><br> Thank you for your endless patience with me. Thank you for understanding me in ways nobody else does. \
              One year of choosing you, and I'd do it again without thinking twice. Here's to forty, fifty, maybe a thousand more years side by side. \
              Happy anniversary, my love.";
  document.getElementById('ai-enter-btn').style.display = 'inline-block';
}

document.getElementById('ai-enter-btn').addEventListener('click', () => {
  transition(() => { showScene('scene-roadmap'); buildRoadmap(); });
});

function buildRoadmap() {
  if (roadBuilt) return;
  roadBuilt = true;
  const world = document.getElementById('road-world');
  world.innerHTML = '';
  const totalHeight = EVENTS.length * 520 + 400;
  world.style.height = totalHeight + 'px';
  const pts = EVENTS.map((_, i) => {
    const y = totalHeight - (i + 1) * 520;
    const side = i % 2 === 0 ? 1 : -1;
    const x = 650 + side * 280;
    return { x, y };
  });
  let d = `M 650 ${totalHeight}`;
  for (let i = 0; i < pts.length; i++) {
    const p0 = i === 0 ? { x: 650, y: totalHeight } : pts[i - 1];
    const p1 = pts[i];
    const midY = (p0.y + p1.y) / 2;
    d += ` C ${p0.x} ${midY}, ${p1.x} ${midY}, ${p1.x} ${p1.y}`;
  }
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '1300');
  svg.setAttribute('height', totalHeight);
  svg.setAttribute('viewBox', '0 0 1300 ' + totalHeight);
  svg.classList.add('road-svg');
  svg.innerHTML = `<defs><linearGradient id="rg"><stop offset="0%" stop-color="#c9406a"/><stop offset="100%" stop-color="#c8a96e"/></linearGradient></defs><path d="${d}" fill="none" stroke="rgba(201,64,106,0.2)" stroke-width="38"/><path d="${d}" fill="none" stroke="url(#rg)" stroke-width="4" stroke-dasharray="10 6"/>`;
  world.appendChild(svg);
  pts.forEach((pt, i) => {
    const ev = EVENTS[i];
    const dot = document.createElement('div');
    dot.className = 'ev-dot';
    dot.style.left = pt.x + 'px';
    dot.style.top = pt.y + 'px';
    world.appendChild(dot);
    
    const isRight = i % 2 === 0;
    const card = document.createElement('div');
    card.className = 'road-event';
    card.style.left = (isRight ? pt.x - 330 : pt.x + 30) + 'px';
    card.style.top = (pt.y - 75) + 'px';
    
    card.innerHTML = `<div class="ev-card"><img class="ev-card-bg-img" src="${ev.images[0]}" alt="${ev.title}" style="width:100%; height:100%; object-fit:cover; position:absolute; top:0; left:0; z-index:1;" /><div class="ev-card-overlay"><div class="ev-title">${ev.title}</div><div class="ev-date">${ev.date}</div></div><div class="ev-card-inner" style="display:none;"></div></div>`;
    
    card.addEventListener('click', (function(evt, idx) {
        return function() { openModal(evt, idx); };
    })(ev, i));
    
    world.appendChild(card);  // ADD THIS LINE
  });
  const viewportHeight = window.innerHeight;
  const visibleHeight = viewportHeight * 0.55;
  maxScroll_r = Math.max(0, totalHeight * zoomScale - visibleHeight);
  targetScroll = 0;
  scrollY_r = 0;
  
  initScroll();
}

function initScroll() {
  const vp = document.getElementById('road-viewport');
  
  // Recalculate on window resize
  window.addEventListener('resize', () => {
    recalculateMaxScroll();
  });
  
  vp.addEventListener('wheel', e => {
    e.preventDefault();
    targetScroll = Math.min(maxScroll_r, Math.max(0, targetScroll + e.deltaY * 0.7));
    hideHint();
  }, { passive: false });
  
  let dragStart = 0, dragScroll = 0, isDrag = false;
  vp.addEventListener('mousedown', e => { isDrag = true; dragStart = e.clientY; dragScroll = targetScroll; });
  window.addEventListener('mousemove', e => { if (!isDrag) return; targetScroll = Math.min(maxScroll_r, Math.max(0, dragScroll + (dragStart - e.clientY) * 1.2)); });
  window.addEventListener('mouseup', () => isDrag = false);
  vp.addEventListener('touchstart', e => { dragStart = e.touches[0].clientY; dragScroll = targetScroll; });
  vp.addEventListener('touchmove', e => { targetScroll = Math.min(maxScroll_r, Math.max(0, dragScroll + (dragStart - e.touches[0].clientY) * 1.5)); });
  
  if (rafId) cancelAnimationFrame(rafId);
  rafLoop();
}

function rafLoop() {
  scrollY_r += (targetScroll - scrollY_r) * 0.08;
  applyScroll();
  rafId = requestAnimationFrame(rafLoop);
}

function applyScroll() {
  const world = document.getElementById('road-world');
  if (world) {
    world.style.transform = `translateX(-50%) rotateX(52deg) translateY(${scrollY_r}px) scale(${zoomScale})`;
    
    // Recalculate max scroll based on current zoom
    const worldHeight = parseFloat(world.style.height) || 0;
    const viewportHeight = window.innerHeight;
    const visibleHeight = viewportHeight * 0.6; // Approximate visible area due to rotation
    const newMaxScroll = Math.max(0, worldHeight * zoomScale - visibleHeight);
    
    if (newMaxScroll !== maxScroll_r) {
      maxScroll_r = newMaxScroll;
      // Clamp targetScroll to new max
      targetScroll = Math.min(maxScroll_r, targetScroll);
    }
  }
  document.getElementById('zoom-level').textContent = Math.round(zoomScale * 100) + '%';
}

function hideHint() {
  const h = document.getElementById('scroll-hint');
  if (h) h.style.opacity = '0';
}

function recalculateMaxScroll() {
  const world = document.getElementById('road-world');
  if (world) {
    const worldHeight = parseFloat(world.style.height) || 0;
    const viewportHeight = window.innerHeight;
    // The 3D rotation reduces visible area; adjust multiplier as needed
    const visibleHeight = viewportHeight * 0.55;
    maxScroll_r = Math.max(0, worldHeight * zoomScale - visibleHeight);
    
    // Clamp current scroll to new max
    if (targetScroll > maxScroll_r) {
      targetScroll = maxScroll_r;
    }
    if (scrollY_r > maxScroll_r) {
      scrollY_r = maxScroll_r;
    }
  }
}

document.getElementById('zoom-in').addEventListener('click', () => { 
  zoomScale = Math.min(2.2, zoomScale + 0.1); 
  recalculateMaxScroll();
  applyScroll(); 
});

document.getElementById('zoom-out').addEventListener('click', () => { 
  zoomScale = Math.max(0.6, zoomScale - 0.1); 
  recalculateMaxScroll();
  applyScroll(); 
});
document.getElementById('roadmap-back-btn').addEventListener('click', () => transition(() => showScene('scene-score')));

function openModal(ev, idx) {
  document.getElementById('modal-num').textContent = `Event ${String(idx + 1).padStart(2, '0')} / ${EVENTS.length}`;
  document.getElementById('modal-title').textContent = ev.title;
  document.getElementById('modal-date').textContent = ev.date;
  document.getElementById('modal-desc').textContent = ev.desc;
  document.getElementById('modal-para').textContent = ev.para;

  const modalInfo = document.querySelector('.modal-info');
  if (modalInfo) modalInfo.scrollTop = 0;

  // Build photo viewer
  const mainImg = document.getElementById('modal-main-img');
  const thumbsContainer = document.getElementById('modal-thumbs');
  thumbsContainer.innerHTML = '';

  mainImg.src = ev.images[0];
  mainImg.alt = ev.title;

  ev.images.forEach((src, i) => {
    const thumb = document.createElement('img');
    thumb.className = 'modal-thumb' + (i === 0 ? ' active' : '');
    thumb.src = src;
    thumb.alt = `${ev.title} photo ${i + 1}`;
    thumb.addEventListener('click', () => {
      mainImg.style.opacity = '0';
      setTimeout(() => {
        mainImg.src = src;
        mainImg.style.opacity = '1';
      }, 200);
      thumbsContainer.querySelectorAll('.modal-thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
    thumbsContainer.appendChild(thumb);
  });

  document.getElementById('modal-thumbs').style.display = ev.images.length > 1 ? 'flex' : 'none';

  document.getElementById('modal-overlay').classList.add('open');
}

document.getElementById('modal-close').addEventListener('click', () => document.getElementById('modal-overlay').classList.remove('open'));
document.getElementById('modal-overlay').addEventListener('click', e => { if (e.target === document.getElementById('modal-overlay')) document.getElementById('modal-overlay').classList.remove('open'); });

function initBg() {
  const bg = document.getElementById('roadmap-bg');
  for (let i = 0; i < 18; i++) {
    const part = document.createElement('div');
    part.className = 'bg-particle';
    const size = 40 + Math.random() * 120;
    part.style.width = size + 'px';
    part.style.height = size + 'px';
    part.style.left = Math.random() * 100 + '%';
    part.style.top = Math.random() * 100 + '%';
    part.style.animationDelay = Math.random() * 15 + 's';
    part.style.animationDuration = 12 + Math.random() * 20 + 's';
    bg.appendChild(part);
  }
}
initBg();

(function spawnPetals() {
  const cont = document.getElementById('petals');
  if (!cont) return;
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    p.textContent = ['🌸', '🌺', '✿', '🌷'][Math.floor(Math.random() * 4)];
    p.style.left = Math.random() * 100 + 'vw';
    p.style.fontSize = (0.7 + Math.random() * 0.8) + 'rem';
    p.style.animationDuration = (8 + Math.random() * 12) + 's';
    cont.appendChild(p);
  }
})();

document.addEventListener('keydown', e => {
  if (e.key === '`') {
    roadBuilt = false;
    transition(() => { showScene('scene-roadmap'); buildRoadmap(); });
  }
});
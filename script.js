/* ===== EDIT BAGIAN INI ===== */
const CONFIG = {
  // Nomor WhatsApp pemilik: format internasional, hanya angka, tanpa + atau spasi. Contoh: "6281234567890"
  // Selama kosong, tombol WhatsApp menampilkan notifikasi kesalahan dan tidak membuka nomor palsu.
  whatsapp: "628125326290",
  waMessage: "Halo Bapak Setiyo, saya ingin berdiskusi mengenai profil dan bidang keahlian Bapak.",
  waKolaborasi: "Halo Bapak Setiyo, saya ingin berdiskusi mengenai peluang kolaborasi.",
  // File CV: letakkan PDF di folder assets/cv/ dengan nama di bawah (atau ubah alamatnya).
  cv: "cv/CV_SBW_Setiyo.pdf",
  emailSubjek: "Diskusi dan kerja sama",
  emailIsi: "Halo Bapak Setiyo, saya ingin berdiskusi mengenai profil dan bidang keahlian Bapak.",
  email: "buditenggarong@gmail.com",        // contoh: "nama@contoh.com"
  instagram: "https://instagram.com/budidigital01",    // contoh: "https://instagram.com/namapengguna"
  // Foto (opsional). Isi alamat file, misalnya "assets/images/profile/setiyo.jpg". Kosong = tampilan tanpa foto.
  // potongan: true = foto PNG tanpa background tampil tanpa frame (badan "berdiri" di antara teks). false = foto berframe.
  foto: { potongan: true, profil: "images/ayah1g.png", tentang: "images/bedua.jpeg",
          // Foto potret di tengah section penutup. Kosong = memakai foto profil di atas. File belum ada = penutup tampil tanpa foto.
          penutup: "images/ayah1.png" }
};

/* Foto kartu Pengalaman.
   Letakkan file di folder yang tertulis. Selama file belum ada, tampil placeholder, bukan foto palsu. */
const FOTO_PENGALAMAN = {
  tambang:    { src: "images/tabang.jpg", cap: "Dokumentasi industri pertambangan" },
  pengajaran: { src: "images/ngajar 2.jpeg", cap: "Dokumentasi mengajar" },
  homestay:   { src: "images/homestay1.avif", cap: "Dokumentasi homestay" }

};

/* Sertifikat: bagian Prestasi muncul otomatis setelah ada data. Contoh:
   { judul: "Sertifikat Kompetensi Guru", lembaga: "Nama Lembaga", tahun: "2020", deskripsi: "Keterangan singkat", src: "assets/images/certificates/guru.jpg" } */
const SERTIFIKAT = [
  {judul : "Sertifikat Kompetensi Guru Profesional", lembaga: "Kementerian Pendidikan Nasional Republik Indonesia", tahun: "2010", deskripsi: "Lulus Sertifikasi Guru dalam jabatan dan dinyatakan sebagai guru PROFESIONAL bidang studi GEOLOGI PERTAMBANGAN", src: "images/sertiv1.jpeg"},
  {judul: "Sertifikat Kompetensi Industri", lembaga: "PT.RASICIPTA CONSULTAMA", tahun: "Jakarta, 11 November 2020", deskripsi: "Berkompeten dalam PEMETAAN SITUASI TOPOGRAFI dengan kualifikasi Surveyor Pemetaan", src: "images/sertiv2.jpeg"},
  {judul: "Sertifikat Kompetensi Guru", lembaga: "PT.RASICIPTA CONSULTAMA", tahun: "Jakarta, 12 November 2020", deskripsi: "On The Job Training Program Upskilling dan Reskilling Guru Kejurusan pada SMK Berstandar industri", src: "images/sertiv3.jpeg"},
  {judul: "Sertifikat Kompetensi Guru", lembaga: "Direktorat Kemitraan dan kementrian pendidikan dan kebudayaan", tahun: "Malang, 21 September - 12 November 2020", deskripsi: "Pelatihan Upskilling dan Reskilling Guru Kejuruan SMK Berstandar Industri dengan judul Pemetaan Situasi Topografi.", src: "images/sertiv4.jpeg"},
  {judul: "Sertifikat Struktur Program", lembaga: "Balai Besar Pengembangan Penjaminan Mutu Pendidikan Vokasi Bidang Bangunan dan Listrik", tahun: "Malang, 12 Novmber 2020", deskripsi: " Upskilling dan Reskilling Guru Kejurusan pada SMK Berstandar industri.", src: "images/hasil.jpeg"},
  {judul: "Sertifikat Ijazah", lembaga: "Sekolah Tinggi Teknologoi Nasional Yogyakarta", tahun: "Yogyakarta, 25 September 1999", deskripsi: "Menyelesaikan Pendidikan Sarjana Teknik Geologi.", src: "images/ijazah.jpeg"},




];
/* Galeri kegiatan: tampil maksimal MAKS_KEGIATAN foto (yang pertama menjadi foto utama yang lebih besar).
   Opsional: tambahkan fokus: "50% 20%" pada satu baris untuk menggeser bagian foto yang dipertahankan saat dipotong (x y, default "50% 30%").
   Taruh file di assets/images/activities/ dengan nama di bawah ini, atau ubah baris sesuai kebutuhan.
   Baris yang filenya belum ada tampil sebagai placeholder. Baris melebihi MAKS_KEGIATAN tidak ditampilkan. */
const MAKS_KEGIATAN = 7;
const KEGIATAN = [
  { src: "images/fotografi.jpeg", judul: "Kerja Lapangan Geologi", kategori: "Kegiatan lapangan geologi", cap: "Dokumentasi kegiatan geologi di lapangan." },
  { src: "images/pensiun.jpeg", judul: "Mengajar Geologi Pertambangan", kategori: "Kegiatan mengajar", cap: "Berbagi ilmu dengan siswa sekolah kejuruan." },
  { src: "images/kerja.jpeg", judul: "Aktivitas Pertambangan", kategori: "Aktivitas pertambangan", cap: "Dokumentasi aktivitas pertambangan." },
  { src: "images/foto.jpeg", judul: "Pelatihan Upskilling dan Reskilling ", kategori: "Aktivitas pelatihan", cap: "Dokumentasi aktivitas pelaithan." },
  { src: "images/pelatihan.jpeg", judul: "Pelatihan Upskilling dan Reskilling", kategori: "Aktivitas pelatihan", cap: "Dokumentasi aktivitas pelaithan." },
  { src: "images/geologi.jpeg", judul: "Kerja Lapangan Fotografi", kategori: "Aktivitas pelatihan Kerja", cap: "Dokumentasi aktivitas pelaithan dan Kerja." },
  { src: "images/reuni.jpeg", judul: "Reuni Akbar STTNAS", kategori: "Aktivitas Temu Kangen", cap: "Dokumentasi aktivitas Temu Kangen." }




];
/* =========================== */

document.documentElement.classList.add("js");
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const WA = String(CONFIG.whatsapp).replace(/\D/g, "");
const waReady = /^\d{8,15}$/.test(WA);
const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

/* ----- Ikon ----- */
const S = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC = {
  success: S('<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>'),
  error: S('<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>'),
  warning: S('<path d="M12 3 2 20h20L12 3Z"/><path d="M12 10v4M12 17.5v.01"/>'),
  info: S('<circle cx="12" cy="12" r="10"/><path d="M12 11v6M12 7.5v.01"/>'),
  mail: S('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  ig: S('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.500" cy="6.500" r=".5"/>'),
  wa: S('<path d="M3 21l1.700-5.1A9 9 0 1 1 8 19.4L3 21Z"/>')
};

/* ===== Notifikasi: success, error, warning, info ===== */
const stack = $("#toasts");
function notify(type, msg, ms = 5200) {
  const host = document.querySelector("dialog[open]") || document.body; // tetap terlihat di atas modal
  if (stack.parentElement !== host) host.appendChild(stack);
  while (stack.children.length >= 4) stack.firstElementChild.remove();
  const el = document.createElement("div");
  el.className = "toast " + type;
  el.setAttribute("role", type === "error" || type === "warning" ? "alert" : "status");
  el.innerHTML = `<span class="t-ic">${IC[type]}</span><p></p><button class="t-x" type="button" aria-label="Tutup notifikasi">&times;</button>`;
  $("p", el).textContent = msg;
  stack.appendChild(el);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("show")));
  let t;
  const close = () => { clearTimeout(t); el.classList.remove("show"); setTimeout(() => el.remove(), 380); };
  const arm = () => { t = setTimeout(close, ms); };
  $(".t-x", el).onclick = close;
  el.addEventListener("mouseenter", () => clearTimeout(t));
  el.addEventListener("mouseleave", arm);
  arm();
}

/* ----- Salin ke papan klip ----- */
async function copyText(text, label) {
  try {
    if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
    else { const a = document.createElement("textarea"); a.value = text; a.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(a); a.select(); const ok = document.execCommand("copy"); a.remove(); if (!ok) throw 0; }
    notify("success", label + " berhasil disalin.");
  } catch { notify("error", "Gagal menyalin. Silakan salin secara manual."); }
}

/* ===== WhatsApp: https://wa.me/NOMOR?text=... ===== */
function openWA(text, infoMsg) {
  if (!waReady) { notify("error", "Nomor WhatsApp belum dikonfigurasi. Isi CONFIG.whatsapp pada script.js."); return false; }
  const a = document.createElement("a");
  a.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(text);
  a.target = "_blank"; a.rel = "noopener noreferrer";
  document.body.appendChild(a); a.click(); a.remove();
  notify("info", infoMsg || "Mengalihkan ke WhatsApp. Lanjutkan percakapan di sana.");
  return true;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-wa]"); if (!b) return;
  openWA(b.dataset.wa === "kolaborasi" ? CONFIG.waKolaborasi : CONFIG.waMessage);
});

/* ----- Hapus bagian yang belum memiliki data ----- */
function dropSection(id) { const s = $("#" + id); if (s) s.remove(); $$('a[href="#' + id + '"]').forEach(a => a.classList.add("off")); }

/* ----- Foto profil ----- */
if (CONFIG.foto.profil) {
  const hf = $("#heroFig"), him = new Image();
  him.alt = "Potret Setiyo Budiwiwoho";
  him.onload = () => { hf.replaceChildren(him); if (CONFIG.foto.potongan) $("#beranda").classList.add("cutout"); };
  him.src = CONFIG.foto.profil;
}
if (CONFIG.foto.tentang) { const f = $("#aboutPhoto"); f.hidden = false; f.innerHTML = `<img src="${esc(CONFIG.foto.tentang)}" alt="Setiyo Budiwiwoho" loading="lazy">`; }

/* ----- Kontak: hanya data yang tersedia ----- */
const igOk = /^https?:\/\/[^\s]+$/.test(CONFIG.instagram);
const mailOk = emailOk(CONFIG.email);
$$("a.mail").forEach(a => { if (mailOk) a.href = "mailto:" + CONFIG.email; else a.classList.add("off"); });
$$("a.ig").forEach(a => { if (igOk) { a.href = CONFIG.instagram; a.target = "_blank"; a.rel = "noopener noreferrer"; } else a.classList.add("off"); });
const igHandle = igOk ? "@" + (CONFIG.instagram.replace(/[?#].*$/, "").replace(/\/+$/, "").split("/").pop() || "instagram") : "";
const cards = [];
cards.push(`<article class="cc wa-c"><span class="cc-ic">${IC.wa}</span><h3>WhatsApp</h3>${waReady ? `<span>+${WA}</span>` : "<span>Hubungi langsung melalui WhatsApp.</span>"}<div class="btns"><button class="btn wa small" data-wa="umum" type="button">Chat WhatsApp</button>${waReady ? '<button class="btn outline small" data-copy="+' + WA + '" data-label="Nomor WhatsApp" type="button">Salin Nomor</button>' : ""}</div></article>`);
cards.push(mailOk
  ? `<article class="cc"><span class="cc-ic">${IC.mail}</span><h3>Email</h3><a class="val" href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a><div class="btns"><a class="btn small" href="mailto:${esc(CONFIG.email)}">Kirim Email</a><button class="btn outline small" data-copy="${esc(CONFIG.email)}" data-label="Alamat email" type="button">Salin</button></div></article>`
  : `<article class="cc soon"><span class="cc-ic">${IC.mail}</span><h3>Email</h3><span class="val">Alamat email segera tersedia.</span><div class="btns"><button class="btn small" data-soon="Email" aria-disabled="true" type="button">Kirim Email</button></div></article>`);
cards.push(igOk
  ? `<article class="cc"><span class="cc-ic">${IC.ig}</span><h3>Instagram</h3><a class="val" href="${esc(CONFIG.instagram)}" target="_blank" rel="noopener noreferrer">${esc(igHandle)}</a><div class="btns"><a class="btn small" href="${esc(CONFIG.instagram)}" target="_blank" rel="noopener noreferrer">Kunjungi Instagram</a></div></article>`
  : `<article class="cc soon"><span class="cc-ic">${IC.ig}</span><h3>Instagram</h3><span class="val">Akun Instagram segera tersedia.</span><div class="btns"><button class="btn small" data-soon="Instagram" aria-disabled="true" type="button">Kunjungi Instagram</button></div></article>`);
$("#contactCards").innerHTML = cards.join("");
/* ----- Email: mailto: hanya jalan bila perangkat punya aplikasi email bawaan, jadi di laptop sering "tidak terjadi apa-apa".
   Di desktop buka Gmail web (tab baru); di HP tetap pakai mailto: agar membuka aplikasi email. ----- */
function openMail() {
  const q = "su=" + encodeURIComponent(CONFIG.emailSubjek || "") + "&body=" + encodeURIComponent(CONFIG.emailIsi || "");
  if (matchMedia("(pointer:coarse)").matches) { location.href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent(CONFIG.emailSubjek || "") + "&body=" + encodeURIComponent(CONFIG.emailIsi || ""); return; }
  const w = window.open("https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(CONFIG.email) + "&" + q, "_blank", "noopener,noreferrer");
  if (!w) { copyText(CONFIG.email, "Alamat email"); return; }
  notify("info", "Membuka Gmail. Bila tidak terbuka, gunakan tombol Salin untuk menyalin alamat email.");
}
document.addEventListener("click", e => {
  const m = e.target.closest('a[href^="mailto:"]');
  if (m && mailOk) { e.preventDefault(); openMail(); }
});
document.addEventListener("click", e => { const b = e.target.closest("[data-copy]"); if (b) copyText(b.dataset.copy, b.dataset.label); const z = e.target.closest("[data-soon]"); if (z) notify("info", z.dataset.soon + " belum tersedia. Silakan hubungi melalui WhatsApp."); });

/* ----- Pemutar foto (lightbox) ----- */
const lb = $("#lb"), media = $("#lbMedia"), cap = $("#lbCap");
let group = [], idx = 0;
function showLb() { const t = group[idx]; media.innerHTML = `<img src="${esc(t.src)}" alt="${esc(t.cap || "")}">`; cap.textContent = t.cap || ""; $("#lbP").hidden = $("#lbN").hidden = group.length < 2; }
const openLb = (list, i) => { group = list; idx = i; showLb(); lb.showModal(); };
const stepLb = d => { idx = (idx + d + group.length) % group.length; showLb(); };
$("#lbP").onclick = () => stepLb(-1); $("#lbN").onclick = () => stepLb(1);
document.addEventListener("keydown", e => { if (!lb.open) return; if (e.key === "ArrowLeft") stepLb(-1); if (e.key === "ArrowRight") stepLb(1); });

/* ----- Sertifikat dan galeri (disembunyikan jika kosong) ----- */
const certs = SERTIFIKAT.filter(c => c.src);
if (!certs.length) dropSection("prestasi");
else {
  $("#certs").innerHTML = certs.map((c, i) => `<article class="cert reveal"><button class="cert-fr" type="button" aria-label="Perbesar sertifikat: ${esc(c.judul || "Sertifikat")}"><img src="${esc(c.src)}" alt="${esc(c.judul || "Sertifikat")}" loading="lazy"></button><div class="cert-b">${c.tahun ? `<p class="cert-yr">${esc(c.tahun)}</p>` : ""}<h3>${esc(c.judul || "Sertifikat")}</h3>${c.lembaga ? `<p class="cert-org">${esc(c.lembaga)}</p>` : ""}${c.deskripsi ? `<p class="cert-ds">${esc(c.deskripsi)}</p>` : ""}<button class="btn small" data-cert="${i}" type="button">Lihat Sertifikat</button></div></article>`).join("");
  const list = certs.map(c => ({ src: c.src, cap: c.judul || "" }));
  $$("#certs .cert").forEach((el, i) => {
    $(".cert-fr", el).style.setProperty("--bg", `url("${certs[i].src}")`);
    $(".cert-fr", el).onclick = $("[data-cert]", el).onclick = () => openLb(list, i);
  });
}
/* ----- Slot foto: foto asli menimpa placeholder; file yang belum ada tetap rapi ----- */
function slot(el, src, cap) {
  el.classList.add("slot"); el.innerHTML = '<span class="ph" aria-hidden="true"></span>';
  if (!src) return;
  const i = new Image(); i.alt = cap || ""; i.decoding = "async";
  i.onload = () => { el.classList.add("ok"); el.dataset.ok = "1"; };
  i.onerror = () => i.remove();
  i.src = src; el.appendChild(i);
}
$$(".xph").forEach(f => { const p = FOTO_PENGALAMAN[f.dataset.xp] || {}; slot(f, p.src, p.cap); f.onclick = () => { if (f.dataset.ok) openLb([p], 0); }; });

const acts = KEGIATAN.filter(k => k.src).slice(0, MAKS_KEGIATAN);
const gal = $("#gallery");
if (!acts.length) gal.remove();
else {
  gal.dataset.n = acts.length;
  gal.innerHTML = acts.map((k, i) => `<figure class="g-item g${i + 1} reveal" style="--d:${i}${k.fokus ? `;--fx:${esc(k.fokus)}` : ""}" role="listitem"><button class="g-btn" type="button" aria-label="Perbesar foto: ${esc(k.judul || "kegiatan")}"><span class="g-slot"></span></button><figcaption><span class="g-cat">${esc(k.kategori || "")}</span><b>${esc(k.judul || "")}</b>${i === 0 && k.cap ? `<span class="g-cap">${esc(k.cap)}</span>` : ""}</figcaption></figure>`).join("");
  $$(".g-btn", gal).forEach((b, i) => {
    const k = acts[i], g = $(".g-slot", b);
    slot(g, k.src, k.judul); g.style.setProperty("--a", (150 + i * 23) + "deg");
    b.onclick = () => {
      if (!g.dataset.ok) { notify("info", "Foto \"" + (k.judul || "kegiatan") + "\" belum ditambahkan."); return; }
      const okIdx = $$(".g-slot", gal).map((x, n) => x.dataset.ok ? n : -1).filter(n => n > -1);
      openLb(okIdx.map(n => ({ src: acts[n].src, cap: [acts[n].judul, acts[n].cap].filter(Boolean).join(". ") })), okIdx.indexOf(i));
    };
  });
}

/* ----- Dialog: penutup umum (lightbox) ----- */
$$("dialog").forEach(d => {
  d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-close]")) d.close(); });
  d.addEventListener("close", () => { document.body.style.overflow = ""; if (stack.parentElement !== document.body) document.body.appendChild(stack); });
});

/* ===== My Work =====
   Tambah proyek baru dengan menambah satu objek di array PROYEK. Tiap proyek = satu card.
   Saat ini hanya ada satu card (Homestay). Proyek tambahan, bila ada, tampil bertumpuk ke bawah.
   - judul, kategori, deskripsi : informasi umum proyek
   - slides : daftar foto/dokumentasi. Setiap slide punya informasinya sendiri:
       foto (alamat file), nama, wilayah, deskripsi, kategori (opsional, default = kategori proyek)
     Isi kosong = tampil teks "menyusul", bukan data karangan. Foto kosong / file belum ada = placeholder.
   Satu slide saja = card tanpa panah dan dot. */
const PROYEK = [
  { judul: "Homestay", kategori: "Property & Accommodation", label: "Homestay",
    deskripsi: "A visual collection of homestay properties across different locations.",
    slides: [
      { foto: "images/homestay1.avif", nama: "Yogyakarta Homestay", wilayah: "Daerah Istimewa Yogyakarta, Kabupaten Bantul, BangunTapan. Jl.Pleret KM 2.3 Perumahan Kawa Vilage Blok Mizu No.2", deskripsi: "Tempat Penginapan" },
      { foto: "images/homestay2.jpeg", nama: "Tenggarong Sebrang Homestay", wilayah: "Kalimantan Timur, Kabupaten Kutai Kartanegara, Tenggarong Sebramg. Desa Karang Tunggal L2. Blok B", deskripsi: "tempat Penginapan" },
      { foto: "images/homestay3.jpeg", nama: "Tenggarong Homestay", wilayah: "Kalimantan Timur, Kabupaten Kutai Kartanegara, Tenggarong. Peerumahan Penerangan Blok C. No.27", deskripsi: "Tempat penginapan" }
    ] }
];

const pad2 = n => String(n).padStart(2, "0");
const soon = t => `<span class="soon">${t}</span>`;
const ARR = { p: S('<path d="m15 5-7 7 7 7"/>'), n: S('<path d="m9 5 7 7-7 7"/>'),
  pin: S('<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/>') };

function buildProject(p, pi) {
  const sl = p.slides || [], n = sl.length, multi = n > 1;
  const info = sl.map((s, k) => `<div class="pj-sl${k ? "" : " on"}" role="group" aria-roledescription="slide" aria-label="${k + 1} dari ${n}"${k ? ' aria-hidden="true" inert' : ""}>
      <span class="pj-no" aria-hidden="true">${pad2(k + 1)}</span>
      <h4 class="pj-nm">${s.nama ? esc(s.nama) : soon("Nama " + (p.label || "proyek") + " menyusul")}</h4>
      <p class="pj-cat">${esc(s.kategori || p.kategori || "")}</p>
      <p class="pj-loc">${ARR.pin}<span>${s.wilayah ? esc(s.wilayah) : soon("Wilayah menyusul")}</span></p>
      <p class="pj-ds">${s.deskripsi ? esc(s.deskripsi) : soon("Deskripsi menyusul")}</p></div>`).join("");
  const el = document.createElement("article");
  el.className = "pj reveal"; el.style.setProperty("--d", pi);
  el.setAttribute("role", "group"); el.setAttribute("aria-roledescription", "carousel"); el.setAttribute("aria-label", "Galeri " + p.judul);
  el.innerHTML = `<div class="pj-view" tabindex="${multi ? 0 : -1}"><div class="pj-rail">${sl.map(() => '<figure class="pj-slide"></figure>').join("")}</div></div>
    <div class="pj-info">
      <header class="pj-head"><h3>${esc(p.judul)}</h3>${p.deskripsi ? `<p>${esc(p.deskripsi)}</p>` : ""}</header>
      <div class="pj-stack">${info}</div>
      ${multi ? `<div class="pj-ctl"><span class="pj-count" aria-hidden="true"></span>
        <div class="pj-dots">${sl.map((_, k) => `<button class="pj-dot" type="button" aria-label="Ke slide ${k + 1}"></button>`).join("")}</div>
        <div class="pj-arr"><button class="pj-btn" data-d="-1" type="button" aria-label="Slide sebelumnya">${ARR.p}</button><button class="pj-btn" data-d="1" type="button" aria-label="Slide berikutnya">${ARR.n}</button></div></div>` : ""}
      <p class="pj-sr" role="status" aria-live="polite"></p>
    </div>`;
  return el;
}

function initProject(el, p) {
  const sl = p.slides || [], n = sl.length;
  const view = $(".pj-view", el), rail = $(".pj-rail", el), figs = $$(".pj-slide", el);
  const infos = $$(".pj-sl", el), dots = $$(".pj-dot", el), count = $(".pj-count", el), sr = $(".pj-sr", el);
  let i = 0, moved = false;

  figs.forEach((f, k) => slot(f, sl[k].foto, [sl[k].nama, sl[k].wilayah].filter(Boolean).join(", ") || p.judul + " " + (k + 1)));

  function go(k, first) {
    i = (k + n) % n;
    rail.style.transform = `translate3d(${-i * 100}%,0,0)`;
    infos.forEach((x, j) => { const on = j === i; x.classList.toggle("on", on); x.setAttribute("aria-hidden", on ? "false" : "true"); x.inert = !on; });
    figs.forEach((f, j) => f.setAttribute("aria-hidden", j === i ? "false" : "true"));
    dots.forEach((d, j) => j === i ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current"));
    if (count) count.textContent = pad2(i + 1) + " / " + pad2(n);
    if (!first) sr.textContent = `Slide ${i + 1} dari ${n}: ${sl[i].nama || "nama menyusul"}, ${sl[i].wilayah || "wilayah menyusul"}`;
  }
  go(0, true);
  if (n > 1) {
    $$(".pj-btn", el).forEach(b => b.onclick = () => go(i + Number(b.dataset.d)));
    dots.forEach((d, k) => d.onclick = () => go(k));
    el.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1); }
    });
    /* Geser dengan jari atau mouse: foto mengikuti jari, lalu menuju slide terdekat */
    let x0 = 0, y0 = 0, dx = 0, id = null, drag = false;
    view.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && e.button !== 0) return; id = e.pointerId; x0 = e.clientX; y0 = e.clientY; dx = 0; drag = false; moved = false; });
    view.addEventListener("pointermove", e => {
      if (e.pointerId !== id) return;
      dx = e.clientX - x0;
      if (!drag) {
        if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - y0)) return;
        drag = true; moved = true; rail.classList.add("drag");
        try { view.setPointerCapture(id); } catch {}
      }
      rail.style.transform = `translate3d(calc(${-i * 100}% + ${dx}px),0,0)`;
    });
    const end = e => {
      if (e.pointerId !== id) return; id = null;
      if (!drag) return;
      drag = false; rail.classList.remove("drag");
      const w = view.clientWidth;
      go(Math.abs(dx) > Math.min(70, w * .18) ? i + (dx < 0 ? 1 : -1) : i);
    };
    view.addEventListener("pointerup", end); view.addEventListener("pointercancel", end);
  }
  /* Klik foto aktif membuka pemutar foto (hanya foto yang sudah tersedia) */
  figs.forEach((f, k) => f.addEventListener("click", () => {
    if (moved) { moved = false; return; }
    if (!f.dataset.ok) { notify("info", "Foto " + (sl[k].nama || (p.label || "Proyek") + " " + (k + 1)) + " belum ditambahkan."); return; }
    const okIdx = figs.map((x, j) => x.dataset.ok ? j : -1).filter(j => j > -1);
    openLb(okIdx.map(j => ({ src: sl[j].foto, cap: [sl[j].nama, sl[j].wilayah].filter(Boolean).join(", ") || p.judul })), okIdx.indexOf(k));
  }));
}

const projectsEl = $("#projects");
const proyek = PROYEK.filter(p => p.slides && p.slides.length);
if (!proyek.length) dropSection("mywork");
else {
  proyek.forEach((p, i) => { const el = buildProject(p, i); projectsEl.appendChild(el); initProject(el, p); });
}

/* ===== Navigasi, gulir, animasi ===== */
const nav = $("#nav"), burger = $("#burger"), totop = $("#totop"), prog = $("#progress");
const setMenu = open => { nav.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); burger.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu"); document.body.style.overflow = open ? "hidden" : ""; };
burger.onclick = () => setMenu(!nav.classList.contains("open"));
matchMedia("(min-width:901px)").addEventListener("change", e => { if (e.matches) setMenu(false); });

/* ----- Navigasi anchor -----
   Posisi dihitung di sini (bukan oleh browser) supaya judul section selalu mendarat tepat di bawah navbar,
   juga bila tinggi halaman bergeser saat foto dimuat. CSS scroll-margin-top tetap ada untuk tautan langsung (#kontak di URL). */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const ANCHOR_GAP = 20; // px, sama dengan --anchor-gap
let navTimer;
function anchorY(el) {
  if (el.id === "beranda") return 0;
  const pt = parseFloat(getComputedStyle(el).paddingTop) || 0;
  return Math.max(0, Math.round(el.getBoundingClientRect().top + scrollY + pt - nav.offsetHeight - ANCHOR_GAP));
}
function goTo(id, { push = true, instant = false } = {}) {
  const el = document.getElementById(id); if (!el) return false;
  // "instant" eksplisit: "auto" akan mengikuti scroll-behavior:smooth dari CSS
  scrollTo({ top: anchorY(el), behavior: instant || reduceMotion.matches ? "instant" : "smooth" });
  if (push && location.hash !== "#" + id) { try { history.pushState(null, "", "#" + id); } catch {} }
  if (!el.hasAttribute("tabindex")) el.tabIndex = -1;
  el.focus({ preventScroll: true });
  // Setelah gulir berhenti, koreksi bila layout bergeser selama perjalanan
  clearTimeout(navTimer);
  let last = -1, n = 0;
  const check = () => {
    if (scrollY === last || ++n > 30) { const y = anchorY(el); if (Math.abs(scrollY - y) > 2) scrollTo({ top: y, behavior: "instant" }); return; }
    last = scrollY; navTimer = setTimeout(check, 120);
  };
  navTimer = setTimeout(check, 200);
  return true;
}
["wheel", "touchstart", "keydown"].forEach(t => addEventListener(t, () => clearTimeout(navTimer), { passive: true }));
document.addEventListener("click", e => {
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const id = decodeURIComponent(a.getAttribute("href").slice(1));
  if (!id || !document.getElementById(id)) return;
  e.preventDefault();
  if (nav.classList.contains("open")) setMenu(false);
  goTo(id);
});
// Dibuka langsung dengan #bagian di URL: sesuaikan lagi setelah foto dan font selesai dimuat
addEventListener("load", () => { const id = decodeURIComponent(location.hash.slice(1)); if (id && document.getElementById(id)) goTo(id, { push: false, instant: true }); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) setMenu(false); });
function onScroll() {
  nav.classList.toggle("solid", scrollY > 60);
  totop.classList.toggle("show", scrollY > 700);
  const max = document.documentElement.scrollHeight - innerHeight;
  prog.style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();
totop.onclick = () => scrollTo({ top: 0, behavior: "smooth" });

const links = $$("#menu a");
const secObs = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  const target = "#" + (["kolaborasi", "penutup"].includes(en.target.id) ? "kontak" : en.target.id);
  links.forEach(l => { const on = l.getAttribute("href") === target; l.classList.toggle("active", on); on ? l.setAttribute("aria-current", "true") : l.removeAttribute("aria-current"); });
}), { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => secObs.observe(s));
const revObs = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); revObs.unobserve(en.target); } }), { threshold: .12 });
$$(".reveal").forEach(el => revObs.observe(el));
/* Perjalanan Karier: garis, nomor, dan tahun muncul bertahap saat babak masuk layar */
const chObs = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); chObs.unobserve(en.target); } }), { threshold: .2, rootMargin: "0px 0px -8% 0px" });
$$(".ch").forEach(el => chObs.observe(el));
$("#year").textContent = new Date().getFullYear();

/* ----- Section penutup: potret di tengah komposisi (hanya dipasang bila filenya ada) ----- */
const closing = $("#penutup");
if (closing) {
  revObs.observe(closing);
  const src = CONFIG.foto.penutup || CONFIG.foto.profil, fig = $("#clPhoto");
  if (src && fig) {
    closing.classList.add("has-photo");
    if (CONFIG.foto.potongan) closing.classList.add("cutout");
    const im = new Image();
    im.alt = "Potret Setiyo Budiwiwoho"; im.decoding = "async"; im.loading = "lazy";
    im.onerror = () => closing.classList.remove("has-photo");
    im.src = src; fig.appendChild(im);
  }
}

/* ----- Tentang Saya: tab interaktif ----- */
const tabs = $$(".tab");
function pickTab(n, focus) { tabs.forEach((t, k) => { const on = k === n; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; $("#" + t.getAttribute("aria-controls")).hidden = !on; }); if (focus) tabs[n].focus(); }
tabs.forEach((t, k) => { t.onclick = () => pickTab(k); t.onkeydown = e => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (d) { e.preventDefault(); pickTab((k + d + tabs.length) % tabs.length, true); } }; });

/* ----- Unduh CV: berfungsi setelah file ada di CONFIG.cv ----- */
$$("a[data-cv]").forEach(a => {
  if (!CONFIG.cv) { a.addEventListener("click", e => { e.preventDefault(); notify("info", "File CV belum tersedia."); }); return; }
  a.href = CONFIG.cv;
  a.addEventListener("click", async e => {
    if (a.dataset.checked) return;
    e.preventDefault();
    let ok = true;
    try { const r = await fetch(CONFIG.cv, { method: "HEAD" }); ok = r.ok; } catch { ok = true; } // dibuka lokal (file://): lanjutkan
    if (!ok) { notify("info", "File CV belum tersedia. Silakan hubungi melalui WhatsApp."); return; }
    a.dataset.checked = "1"; a.click(); delete a.dataset.checked;
  });
});

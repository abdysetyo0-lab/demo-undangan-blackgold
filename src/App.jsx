import React, { useState, useEffect, useRef } from 'react';
import {
  MailOpen,
  Music,
  VolumeX,
  Calendar,
  MapPin,
  Copy,
  Check,
  Heart,
  Home,
  Users,
  Gift,
  MessageCircle,
  X,
  Send,
  Sparkles,
  Eye,
  CheckCircle2,
  HelpCircle,
  XCircle,
  Clock,
  Image as ImageIcon,
  Trash2,
  ExternalLink,
  Link2,
} from 'lucide-react';

// Komponen ikon Instagram custom (SVG) agar aman dari perubahan versi lucide-react
const Instagram = ({ size = 16, className = '' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

/**
 * ============================================================================
 * 1. ARSITEKTUR DATA TERPUSAT (SIAP DIPISAH KE `src/data/undanganData.js`)
 * Setiap ada klien baru, cukup ubah data di bawah ini tanpa membongkar kode UI.
 * ============================================================================
 */
const undanganData = {
  // Pengaturan Paket: true = Paket Dengan Foto (Default), false = Paket Tanpa Foto
  pakaiFoto: true,

  // Set false sebelum deploy ke klien asli agar bar tombol demo tidak tampil
  tampilkanDemoToggle: true,

  // Identitas brand & WhatsApp pembuat undangan (format 62 tanpa angka 0 di depan)
  brandPembuat: 'AbdySetyo Digital',
  waPembuat: '6285656050540',
  pesanWaPembuat:
    'Halo AbdySetyo Digital, saya tertarik pesan undangan digital seperti tema Black & Gold ini.',

  // Konfigurasi Musik Latar (file perfect.mp3 berada di folder public/)
  musik: {
    judul: 'Perfect - Ed Sheeran',
    src: '/perfect.mp3',
  },

  // Target waktu acara (28 Maret 2027, zona WIB +07:00)
  tanggalTargetISO: '2027-03-28T08:00:00+07:00',
  tanggalTampil: 'Minggu, 28 Maret 2027',
  tanggalAngka: '28 . 03 . 2027',

  // Foto Cover & Hero Arch (URL Unsplash Valid)
  fotoCover:
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
  fotoHeroArch:
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80',

  // Data Mempelai
  mempelai: {
    panggilanWanita: 'Nadia',
    panggilanPria: 'Dimas',
    wanita: {
      namaLengkap: 'Nadia Putri Maharani, S.E.',
      inisial: 'N',
      keteranganOrtu: 'Putri kedua dari',
      namaAyah: 'Bapak Hendra Wijaya',
      namaIbu: 'Ibu Siti Aminah',
      instagram: 'nadiaputri.m',
      foto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80',
    },
    pria: {
      namaLengkap: 'Dimas Pratama Wijaya, S.Kom.',
      inisial: 'D',
      keteranganOrtu: 'Putra pertama dari',
      namaAyah: 'Bapak Agus Santoso',
      namaIbu: 'Ibu Dewi Lestari',
      instagram: 'dimaspratama.w',
      foto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80',
    },
  },

  // Detail Acara (Akad Nikah & Resepsi)
  acara: {
    akad: {
      judul: 'Akad Nikah',
      hariTanggal: 'Minggu, 28 Maret 2027',
      waktu: '08.00 – 10.00 WIB',
      tempat: 'Masjid Agung Al-Ikhlas',
      alamat: 'Jl. Pemuda No. 45, Kota Semarang, Jawa Tengah',
      mapsUrl: 'https://maps.google.com/?q=Masjid+Agung+Al-Ikhlas+Semarang',
    },
    resepsi: {
      judul: 'Resepsi Pernikahan',
      hariTanggal: 'Minggu, 28 Maret 2027',
      waktu: '11.00 – 14.00 WIB',
      tempat: 'Ballroom Hotel Grand Cempaka',
      alamat: 'Jl. Pandanaran No. 120, Kota Semarang, Jawa Tengah',
      mapsUrl: 'https://maps.google.com/?q=Hotel+Grand+Cempaka+Semarang',
    },
  },

  // Galeri Foto Prewedding (6 Foto Unsplash Valid)
  galeri: [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
      caption: 'Momen Bahagia Bersama',
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
      caption: 'Langkah Awal Menuju Halal',
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
      caption: 'Nuansa Hangat Penuh Cinta',
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
      caption: 'Senyum Penuh Syukur',
    },
    {
      id: 5,
      url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80',
      caption: 'Janji Suci Abadi',
    },
    {
      id: 6,
      url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80',
      caption: 'Menyambut Hari Bahagia',
    },
  ],

  // Kisah Cinta Singkat (Tampil otomatis menggantikan Galeri saat `pakaiFoto: false`)
  kisahCinta: [
    {
      tahun: '2023',
      judul: 'Awal Pertemuan',
      cerita:
        'Pertemuan sederhana di sebuah acara kampus yang tak disangka menjadi awal dari obrolan panjang penuh makna.',
    },
    {
      tahun: '2025',
      judul: 'Komitmen & Lamaran',
      cerita:
        'Dengan restu kedua keluarga besar, kami memantapkan hati untuk melangkah menuju ikatan yang lebih serius.',
    },
    {
      tahun: '2027',
      judul: 'Menuju Hari Bahagia',
      cerita:
        'InsyaAllah kami siap mengucap janji suci pernikahan untuk membangun rumah tangga yang sakinah, mawaddah, warahmah.',
    },
  ],

  // Daftar Amplop Digital (Kado Cashless - BCA, BRI, DANA)
  amplopDigital: [
    {
      id: 'bca',
      bank: 'BANK BCA',
      tipe: 'PRIORITAS BLACK',
      nomor: '1234 5678 90',
      nomorRaw: '1234567890',
      atasNama: 'Dimas Pratama Wijaya',
    },
    {
      id: 'bri',
      bank: 'BANK BRI',
      tipe: 'PLATINUM CARD',
      nomor: '0987 6543 2101 234',
      nomorRaw: '098765432101234',
      atasNama: 'Nadia Putri Maharani',
    },
    {
      id: 'dana',
      bank: 'DANA',
      tipe: 'E-WALLET DIGITAL',
      nomor: '0812 3456 7890',
      nomorRaw: '081234567890',
      atasNama: 'Nadia Putri Maharani',
    },
  ],

  // 3 Contoh Ucapan Awal agar tampilan demo langsung terlihat hidup
  ucapanAwal: [
    {
      id: 'init-1',
      nama: 'Raka & Sinta',
      kehadiran: 'Hadir',
      pesan:
        'MasyaAllah, selamat menempuh hidup baru Nadia & Dimas! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah sampai akhir hayat.',
      waktu: '2 jam yang lalu',
    },
    {
      id: 'init-2',
      nama: 'Budi Santoso',
      kehadiran: 'Hadir',
      pesan:
        'Lancar terus sampai hari H ya bro Dimas & Mbak Nadia. InsyaAllah siap hadir meramaikan resepsi di Semarang!',
      waktu: '5 jam yang lalu',
    },
    {
      id: 'init-3',
      nama: 'Ayu Lestari',
      kehadiran: 'Masih Ragu',
      pesan:
        'Barakallahu lakuma wa baraka alaikuma. Mohon maaf masih menyesuaikan jadwal dinas, tapi doa terbaik selalu menyertai kalian berdua.',
      waktu: '1 hari yang lalu',
    },
  ],
};

/**
 * ============================================================================
 * HELPER SALIN TEKS KE CLIPBOARD (AMAN DI SEMUA BROWSER HP & LAPTOP)
 * ============================================================================
 */
async function salinTeksKeClipboard(teks) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(teks);
  } else {
    const textArea = document.createElement('textarea');
    textArea.value = teks;
    textArea.style.position = 'fixed';
    textArea.style.left = '-9999px';
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
  }
}

/**
 * ============================================================================
 * FUNGSI SUBMIT UCAPAN TERPISAH (SIAP INTEGRASI GOOGLE APPS SCRIPT / DATABASE)
 * ============================================================================
 */
async function kirimUcapanKeServer(dataBaru) {
  try {
    const STORAGE_KEY = 'undangan_blackgold_nadia_dimas_v3';
    const existingRaw = localStorage.getItem(STORAGE_KEY);
    const existing = existingRaw ? JSON.parse(existingRaw) : undanganData.ucapanAwal;
    const updated = [dataBaru, ...existing];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return { success: true, data: updated };
  } catch (error) {
    console.error('Gagal menyimpan ucapan:', error);
    return { success: false, error };
  }
}

/**
 * ============================================================================
 * 2. KOMPONEN `SafeImage` (ANTI FOTO HILANG + FALLBACK EMAS ESTETIK)
 * ============================================================================
 */
function SafeImage({ src, alt, fallbackInitial = 'N&D', className = '' }) {
  const [hasError, setHasError] = useState(false);

  // Reset error state jika URL berubah
  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-[#1A1A1F] via-[#141417] to-[#0B0B0D] flex flex-col items-center justify-center p-4 text-center border border-[#D4AF37]/30 ${className}`}
      >
        <Sparkles className="w-5 h-5 text-[#D4AF37] mb-1.5 opacity-80" />
        <span className="font-script-luxury text-3xl text-gold-shimmer leading-none">
          {fallbackInitial}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="eager"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover block ${className}`}
    />
  );
}

/**
 * ============================================================================
 * 3. KOMPONEN ORNAMEN SVG MEWAH & PARTIKEL EMAS (SEMUA `pointer-events-none`)
 * ============================================================================
 */

// Ornamen Sudut Floral/Arabesque Emas (z-0 agar tidak menutupi interaksi)
function CornerFlourish({ position = 'tl', size = 'w-14 h-14', opacity = 'opacity-75' }) {
  const posClasses = {
    tl: 'top-2.5 left-2.5',
    tr: 'top-2.5 right-2.5 -scale-x-100',
    bl: 'bottom-2.5 left-2.5 -scale-y-100',
    br: 'bottom-2.5 right-2.5 -scale-x-100 -scale-y-100',
  };

  return (
    <div
      className={`absolute ${posClasses[position]} ${size} ${opacity} pointer-events-none select-none z-0`}
    >
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full animate-sway"
      >
        <defs>
          <linearGradient id={`goldGrad-${position}`} x1="0" y1="0" x2="100" y2="100">
            <stop offset="0%" stopColor="#F3E5AB" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#AA7C11" />
          </linearGradient>
        </defs>
        <path
          d="M6 90 V22 C6 12 12 6 22 6 H90"
          stroke={`url(#goldGrad-${position})`}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M14 76 V26 C14 18 18 14 26 14 H76"
          stroke={`url(#goldGrad-${position})`}
          strokeWidth="1"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
        <path
          d="M18 18 C32 18 42 26 42 36 C42 42 36 46 31 44 C26 42 25 35 30 32"
          stroke={`url(#goldGrad-${position})`}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M18 18 C18 32 26 42 36 42 C42 42 46 36 44 31"
          stroke={`url(#goldGrad-${position})`}
          strokeWidth="1.2"
          strokeOpacity="0.8"
          strokeLinecap="round"
        />
        <path
          d="M18 18 L28 28 L18 32 L14 22 Z"
          fill={`url(#goldGrad-${position})`}
          fillOpacity="0.85"
        />
        <circle cx="52" cy="14" r="2.2" fill="#F3E5AB" />
        <circle cx="14" cy="52" r="2.2" fill="#F3E5AB" />
        <circle cx="28" cy="28" r="1.8" fill="#F3E5AB" />
      </svg>
    </div>
  );
}

// Mandala Emas Berputar Pelan (Watermark Background z-0)
function MandalaBg({ className = 'w-72 h-72 opacity-15' }) {
  return (
    <div className={`pointer-events-none select-none z-0 ${className}`}>
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full animate-spin-mandala"
      >
        <defs>
          <linearGradient id="mandalaGold" x1="0" y1="0" x2="200" y2="200">
            <stop offset="0%" stopColor="#F3E5AB" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#AA7C11" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="94" stroke="url(#mandalaGold)" strokeWidth="0.8" strokeDasharray="3 4" />
        <circle cx="100" cy="100" r="82" stroke="url(#mandalaGold)" strokeWidth="1" />
        <circle cx="100" cy="100" r="56" stroke="url(#mandalaGold)" strokeWidth="0.8" strokeOpacity="0.7" />
        <circle cx="100" cy="100" r="28" stroke="url(#mandalaGold)" strokeWidth="1" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 100 100)`}>
            <path
              d="M100 18 C110 40 110 62 100 74 C90 62 90 40 100 18 Z"
              stroke="url(#mandalaGold)"
              strokeWidth="0.9"
              fill="url(#mandalaGold)"
              fillOpacity="0.06"
            />
            <circle cx="100" cy="10" r="2" fill="#F3E5AB" />
          </g>
        ))}
      </svg>
    </div>
  );
}

// Divider Ornamen Emas Berlian-Daun
function OrnateDivider() {
  return (
    <div className="flex items-center justify-center my-4 px-4 pointer-events-none">
      <svg viewBox="0 0 260 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-56 h-5">
        <defs>
          <linearGradient id="divGold" x1="0" y1="12" x2="260" y2="12">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
            <stop offset="35%" stopColor="#D4AF37" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#F3E5AB" />
            <stop offset="65%" stopColor="#D4AF37" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="8" y1="12" x2="104" y2="12" stroke="url(#divGold)" strokeWidth="1.2" />
        <line x1="156" y1="12" x2="252" y2="12" stroke="url(#divGold)" strokeWidth="1.2" />
        <path d="M108 12 Q115 6 122 12 Q115 18 108 12 Z" fill="#D4AF37" fillOpacity="0.7" />
        <path d="M152 12 Q145 6 138 12 Q145 18 152 12 Z" fill="#D4AF37" fillOpacity="0.7" />
        <path d="M130 3 L137 12 L130 21 L123 12 Z" fill="#F3E5AB" stroke="#AA7C11" strokeWidth="1" />
      </svg>
    </div>
  );
}

// Partikel Debu Emas Melayang (z-[55] agar muncul di atas cover & isi undangan tanpa menghalangi klik)
const DUST_PARTICLES = [
  { left: '8%', size: 3, duration: 11, delay: -2 },
  { left: '19%', size: 2.5, duration: 14, delay: -6 },
  { left: '31%', size: 3.5, duration: 12, delay: -4 },
  { left: '44%', size: 2.5, duration: 15, delay: -9 },
  { left: '57%', size: 3, duration: 10, delay: -3 },
  { left: '70%', size: 2.5, duration: 13, delay: -7 },
  { left: '82%', size: 3.5, duration: 11, delay: -5 },
  { left: '91%', size: 2.5, duration: 14, delay: -1 },
];

function GoldDustParticles() {
  return (
    <div className="fixed inset-0 max-w-[430px] mx-auto pointer-events-none overflow-hidden z-[55]">
      {DUST_PARTICLES.map((p, i) => (
        <span
          key={i}
          className="absolute bottom-[-10px] rounded-full bg-[#F3E5AB] animate-gold-dust"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            boxShadow: '0 0 8px 1px rgba(212, 175, 55, 0.8)',
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

/**
 * ============================================================================
 * 4. GENERATOR PIANO ROMANTIS CADANGAN (WEB AUDIO API)
 * Digunakan otomatis jika file `/perfect.mp3` gagal dimuat
 * ============================================================================
 */
function createRomanticPianoEngine() {
  let ctx = null;
  let intervalId = null;
  let step = 0;

  // Progresi akor balada romantis lembut (G - Em - C - D dalam 6/8)
  const chords = [
    [392.0, 493.88, 587.33], // G major
    [329.63, 392.0, 493.88], // E minor
    [261.63, 329.63, 392.0], // C major
    [293.66, 369.99, 440.0], // D major
  ];

  const playNote = (freq, duration = 1.6, gainPeak = 0.045) => {
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  };

  return {
    start: () => {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        if (!ctx) ctx = new AudioCtx();
        if (ctx.state === 'suspended') ctx.resume();

        if (intervalId) clearInterval(intervalId);
        const tick = () => {
          const chord = chords[Math.floor(step / 3) % chords.length];
          const note = chord[step % 3];
          playNote(note, 1.8, 0.04);
          if (step % 3 === 0) {
            playNote(chord[0] / 2, 2.4, 0.035); // Bass lembut
          }
          step++;
        };
        tick();
        intervalId = setInterval(tick, 620);
        return true;
      } catch (err) {
        return false;
      }
    },
    stop: () => {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    },
  };
}

/**
 * ============================================================================
 * 5. HALAMAN KHUSUS PEMBUAT LINK NAMA TAMU (AKSES VIA `?kirim=1`)
 * Daftar tamu, template pesan, & status terkirim otomatis tersimpan di browser.
 * ============================================================================
 */
function GeneratorLinkTamu({ showToast }) {
  const pasangan = `${undanganData.mempelai.panggilanWanita} & ${undanganData.mempelai.panggilanPria}`;

  // Ambil alamat domain website secara otomatis agar selalu klop di link klien mana pun
  const baseUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://demo-undangan-blackgold.vercel.app/';

  // Preset teks pengantar WhatsApp (kode [NAMA] dan [LINK] otomatis diganti sistem)
  const TEMPLATE_FORMAL = `Kepada Yth.\nBapak/Ibu/Saudara/i *[NAMA]*\nDi tempat\n\nAssalamu'alaikum Wr. Wb.\n\nTanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami:\n\n*${pasangan}*\nHari/Tanggal: ${undanganData.tanggalTampil}\n\nInfo lengkap & lokasi acara dapat diakses melalui tautan berikut:\n[LINK]\n\nMerupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.\n\nTerima kasih.\nWassalamu'alaikum Wr. Wb.`;

  const TEMPLATE_SANTAI = `Halo *[NAMA]*! ✨\n\nInsyaAllah kami (*${pasangan}*) akan melangsungkan pernikahan pada *${undanganData.tanggalTampil}*.\n\nYuk intip detail acara dan lokasinya di undangan digital kami:\n[LINK]\n\nBesar harapan kami kamu bisa hadir meramaikan hari bahagia kami ya. Mohon doa restunya! 🙏💛`;

  // Kunci penyimpanan otomatis di browser (localStorage)
  const STORAGE_LIST_KEY = 'abdysetyo_daftar_tamu_v1';
  const STORAGE_TEMPLATE_KEY = 'abdysetyo_template_pesan_v1';
  const STORAGE_GAYA_KEY = 'abdysetyo_gaya_teks_v1';
  const STORAGE_SENT_KEY = 'abdysetyo_tamu_terkirim_v1';

  // Muat daftar nama tamu terakhir yang tersimpan di browser
  const [daftarTeksTamu, setDaftarTeksTamu] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LIST_KEY);
      return saved !== null
        ? saved
        : 'Bapak Raka & Keluarga\nMbak Sinta\nMas Budi Santoso';
    } catch {
      return 'Bapak Raka & Keluarga\nMbak Sinta\nMas Budi Santoso';
    }
  });

  // Muat gaya bahasa & template pesan terakhir dari browser
  const [gayaTeks, setGayaTeks] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_GAYA_KEY) || 'formal';
    } catch {
      return 'formal';
    }
  });

  const [templatePesan, setTemplatePesan] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_TEMPLATE_KEY);
      return saved !== null ? saved : TEMPLATE_FORMAL;
    } catch {
      return TEMPLATE_FORMAL;
    }
  });

  // Muat status tamu yang sudah dikirimi/disalin dari browser
  const [sudahDikirim, setSudahDikirim] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_SENT_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Auto-save daftar nama tamu setiap kali diketik atau diubah
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LIST_KEY, daftarTeksTamu);
    } catch {
      // Abaikan jika browser membatasi localStorage
    }
  }, [daftarTeksTamu]);

  // Auto-save gaya bahasa & teks kata pengantar setiap kali diubah
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_GAYA_KEY, gayaTeks);
      localStorage.setItem(STORAGE_TEMPLATE_KEY, templatePesan);
    } catch {
      // Abaikan jika browser membatasi localStorage
    }
  }, [gayaTeks, templatePesan]);

  // Ubah isi textarea menjadi array nama tamu yang bersih dari baris kosong
  const daftarTamu = daftarTeksTamu
    .split('\n')
    .map((baris) => baris.trim())
    .filter((baris) => baris.length > 0);

  // Buat link unik per tamu (`?to=Nama+Tamu`)
  const buatLinkTamu = (nama) => {
    const encoded = encodeURIComponent(nama).replace(/%20/g, '+');
    return `${baseUrl}?to=${encoded}`;
  };

  // Gabungkan nama tamu dan link unik ke dalam template pesan WhatsApp
  const buatPesanLengkap = (nama) => {
    const link = buatLinkTamu(nama);
    return templatePesan
      .replace(/\[NAMA\]/g, nama)
      .replace(/\[LINK\]/g, link);
  };

  // Tandai tamu sudah dikirimi pesan
  const tandaiTerkirim = (nama) => {
    const next = { ...sudahDikirim, [nama]: true };
    setSudahDikirim(next);
    try {
      localStorage.setItem(STORAGE_SENT_KEY, JSON.stringify(next));
    } catch {
      // Abaikan jika browser membatasi localStorage
    }
  };

  // Ganti preset gaya bahasa
  const pilihGaya = (mode) => {
    setGayaTeks(mode);
    setTemplatePesan(mode === 'formal' ? TEMPLATE_FORMAL : TEMPLATE_SANTAI);
    showToast(
      mode === 'formal'
        ? 'Template diubah ke Formal Islami'
        : 'Template diubah ke Santai & Akrab'
    );
  };

  // Handler salin teks lengkap / link saja
  const handleSalin = async (nama, hanyaLink = false) => {
    try {
      const teks = hanyaLink ? buatLinkTamu(nama) : buatPesanLengkap(nama);
      await salinTeksKeClipboard(teks);
      tandaiTerkirim(nama);
      showToast(
        hanyaLink
          ? `Link untuk ${nama} disalin!`
          : `Pesan undangan ${nama} disalin!`
      );
    } catch {
      showToast('Gagal menyalin otomatis. Silakan salin manual.');
    }
  };

  // Handler tombol Kirim WA langsung
  const handleKirimWa = (nama) => {
    tandaiTerkirim(nama);
    const pesan = buatPesanLengkap(nama);
    const waUrl = `https://wa.me/?text=${encodeURIComponent(pesan)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  // Hitung berapa tamu pada daftar saat ini yang sudah ditandai terkirim
  const jumlahTerkirim = daftarTamu.filter((n) => sudahDikirim[n]).length;

  return (
    <div className="relative z-10 max-w-[460px] mx-auto min-h-screen bg-[#0B0B0D] text-[#F5F0E6] font-sans-luxury shadow-2xl sm:border-x sm:border-[#D4AF37]/25 px-5 py-8 pb-16">
      {/* Header Halaman Generator */}
      <div className="text-center relative">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A1A1F] border border-[#D4AF37]/40 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F3E5AB]">
          <Sparkles className="w-3 h-3 text-[#D4AF37]" />
          <span>{undanganData.brandPembuat}</span>
        </span>
        <h1 className="font-serif-luxury text-2xl font-bold text-[#F3E5AB] mt-3">
          Pembuat Link Nama Tamu
        </h1>
        <p className="text-xs text-[#CFC6B4] mt-1">
          Undangan Pernikahan <span className="text-[#F3E5AB] font-semibold">{pasangan}</span>
        </p>

        {/* Tombol Cepat Kembali ke Tampilan Undangan */}
        <a
          href={baseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#141417] hover:bg-[#D4AF37] border border-[#D4AF37]/45 text-[11px] font-semibold text-[#F3E5AB] hover:text-[#0B0B0D] transition"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Lihat Tampilan Undangan</span>
        </a>
      </div>

      <OrnateDivider />

      {/* Langkah 1: Kotak Input Daftar Nama Tamu */}
      <div className="bg-[#1A1A1F] border border-[#D4AF37]/35 rounded-2xl p-4 space-y-3 shadow-xl">
        <div className="flex items-center justify-between gap-2">
          <label className="text-xs font-bold text-[#F3E5AB] flex items-center gap-1.5">
            <Users className="w-4 h-4 text-[#D4AF37]" />
            <span>1. Daftar Nama Tamu</span>
          </label>
          {daftarTeksTamu.trim() !== '' && (
            <button
              type="button"
              onClick={() => {
                setDaftarTeksTamu('');
                showToast('Daftar tamu dibersihkan');
              }}
              className="inline-flex items-center gap-1 text-[10px] text-rose-300 hover:text-rose-200 transition"
            >
              <Trash2 className="w-3 h-3" />
              <span>Bersihkan</span>
            </button>
          )}
        </div>
        <p className="text-[11px] text-[#CFC6B4] leading-relaxed">
          Ketik atau <span className="italic">paste</span> daftar tamu di bawah ini. Pisahkan tiap nama dengan baris baru (tekan <span className="text-[#F3E5AB] font-semibold">Enter</span>). Daftar otomatis tersimpan di browser.
        </p>
        <textarea
          rows="5"
          value={daftarTeksTamu}
          onChange={(e) => setDaftarTeksTamu(e.target.value)}
          placeholder={'Contoh:\nBapak Raka & Keluarga\nMbak Sinta\nMas Budi Santoso'}
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0B0D] border border-[#D4AF37]/35 text-xs text-[#F5F0E6] placeholder:text-[#CFC6B4]/40 focus:outline-none focus:border-[#D4AF37] leading-relaxed"
        />
      </div>

      {/* Langkah 2: Pilihan & Edit Kata Pengantar WhatsApp */}
      <div className="mt-4 bg-[#1A1A1F] border border-[#D4AF37]/35 rounded-2xl p-4 space-y-3 shadow-xl">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="text-xs font-bold text-[#F3E5AB] flex items-center gap-1.5">
            <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
            <span>2. Kata Pengantar WA</span>
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => pilihGaya('formal')}
              className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border transition ${
                gayaTeks === 'formal'
                  ? 'bg-[#D4AF37] text-[#0B0B0D] border-[#F3E5AB]'
                  : 'bg-[#0B0B0D] text-[#CFC6B4] border-[#D4AF37]/30 hover:text-[#F3E5AB]'
              }`}
            >
              Formal Islami
            </button>
            <button
              type="button"
              onClick={() => pilihGaya('santai')}
              className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border transition ${
                gayaTeks === 'santai'
                  ? 'bg-[#D4AF37] text-[#0B0B0D] border-[#F3E5AB]'
                  : 'bg-[#0B0B0D] text-[#CFC6B4] border-[#D4AF37]/30 hover:text-[#F3E5AB]'
              }`}
            >
              Santai / Akrab
            </button>
          </div>
        </div>
        <p className="text-[10px] text-[#CFC6B4]/80">
          Jangan hapus kode <span className="text-[#F3E5AB] font-mono">[NAMA]</span> dan{' '}
          <span className="text-[#F3E5AB] font-mono">[LINK]</span> karena otomatis diganti sistem.
        </p>
        <textarea
          rows="6"
          value={templatePesan}
          onChange={(e) => setTemplatePesan(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0B0D] border border-[#D4AF37]/35 text-[11px] text-[#F5F0E6] focus:outline-none focus:border-[#D4AF37] leading-relaxed"
        />
      </div>

      {/* Langkah 3: Daftar Hasil Link Tamu Siap Kirim */}
      <div className="mt-6">
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#F3E5AB]">
            3. Daftar Siap Kirim ({daftarTamu.length} Tamu)
          </h2>
          {daftarTamu.length > 0 && (
            <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-700/50 font-semibold">
              {jumlahTerkirim}/{daftarTamu.length} Terkirim
            </span>
          )}
        </div>

        {daftarTamu.length === 0 ? (
          <div className="bg-[#141417] border border-dashed border-[#D4AF37]/30 rounded-2xl p-6 text-center text-xs text-[#CFC6B4]/75">
            Belum ada nama tamu. Silakan ketik minimal 1 nama pada kotak di atas.
          </div>
        ) : (
          <div className="space-y-3">
            {daftarTamu.map((nama, idx) => {
              const linkTamu = buatLinkTamu(nama);
              const isSent = Boolean(sudahDikirim[nama]);
              return (
                <div
                  key={`${nama}-${idx}`}
                  className={`rounded-2xl p-4 border shadow-lg transition ${
                    isSent
                      ? 'bg-[#141A16] border-emerald-600/45'
                      : 'bg-[#1A1A1F] border-[#D4AF37]/35'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#F3E5AB] break-words">
                        {idx + 1}. {nama}
                      </p>
                      <p className="text-[10px] text-[#CFC6B4]/70 truncate mt-0.5 font-mono">
                        {linkTamu}
                      </p>
                    </div>
                    {isSent && (
                      <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-950/90 text-emerald-300 border border-emerald-700/50 text-[10px] font-semibold">
                        <Check className="w-3 h-3" />
                        <span>Terkirim</span>
                      </span>
                    )}
                  </div>

                  {/* 3 Tombol Aksi: Kirim WA, Salin Pesan, Salin Link */}
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => handleKirimWa(nama)}
                      className="btn-gold-foil py-2 px-2 rounded-xl text-[#0B0B0D] text-[11px] font-bold flex items-center justify-center gap-1 shadow-md active:scale-[0.98] transition"
                    >
                      <Send className="w-3 h-3 relative z-10" />
                      <span className="relative z-10">Kirim WA</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSalin(nama, false)}
                      className="py-2 px-2 rounded-xl bg-[#0B0B0D] hover:bg-[#D4AF37]/20 border border-[#D4AF37]/45 text-[#F3E5AB] text-[11px] font-semibold flex items-center justify-center gap-1 transition"
                    >
                      <Copy className="w-3 h-3" />
                      <span>Salin Teks</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSalin(nama, true)}
                      className="py-2 px-2 rounded-xl bg-[#0B0B0D] hover:bg-[#D4AF37]/20 border border-[#D4AF37]/45 text-[#CFC6B4] hover:text-[#F3E5AB] text-[11px] font-semibold flex items-center justify-center gap-1 transition"
                    >
                      <Link2 className="w-3 h-3" />
                      <span>Salin Link</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer Kecil Generator */}
      <p className="mt-8 text-center text-[10px] text-[#CFC6B4]/55">
        Tools eksklusif klien dari{' '}
        <span className="text-[#F3E5AB] font-semibold">{undanganData.brandPembuat}</span>
      </p>
    </div>
  );
}

/**
 * ============================================================================
 * KOMPONEN UTAMA APLIKASI UNDANGAN DIGITAL (LUXURY BLACK & GOLD)
 * ============================================================================
 */
export default function App() {
  // Deteksi otomatis apakah URL sedang membuka halaman pembuat link tamu (`?kirim=1`)
  const [isGeneratorMode] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.has('kirim');
    } catch {
      return false;
    }
  });

  // State buka/tutup cover pembuka (mengunci scroll saat false)
  const [isOpened, setIsOpened] = useState(false);

  // State mode Paket Dengan Foto (default true dari undanganData)
  const [pakaiFoto, setPakaiFoto] = useState(undanganData.pakaiFoto);

  // State nama tamu otomatis dari parameter URL `?to=`
  const [namaTamu, setNamaTamu] = useState('Tamu Undangan');

  // State Musik Latar (MP3 asli + Piano Cadangan)
  const audioRef = useRef(null);
  const pianoEngineRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // State Live Countdown
  const [countdown, setCountdown] = useState({
    hari: 0,
    jam: 0,
    menit: 0,
    detik: 0,
  });

  // State Lightbox Galeri
  const [lightboxImg, setLightboxImg] = useState(null);

  // State Notifikasi Toast & Salin Rekening
  const [toastMsg, setToastMsg] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  // State Buku Tamu & RSVP
  const [ucapanList, setUcapanList] = useState(undanganData.ucapanAwal);
  const [formNama, setFormNama] = useState('');
  const [formKehadiran, setFormKehadiran] = useState('Hadir');
  const [formPesan, setFormPesan] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // State Navigasi Bawah Aktif
  const [activeSection, setActiveSection] = useState('home');

  // Link WhatsApp otomatis ke AbdySetyo Digital dengan teks pesan siap kirim
  const waOrderUrl = `https://wa.me/${undanganData.waPembuat}?text=${encodeURIComponent(
    undanganData.pesanWaPembuat
  )}`;

  // Inisialisasi piano engine cadangan sekali
  useEffect(() => {
    pianoEngineRef.current = createRomanticPianoEngine();
    return () => {
      if (pianoEngineRef.current) pianoEngineRef.current.stop();
    };
  }, []);

  // Helper tampilkan notifikasi toast emas
  const showToast = (pesan) => {
    setToastMsg(pesan);
    setTimeout(() => {
      setToastMsg((prev) => (prev === pesan ? '' : prev));
    }, 2600);
  };

  // 1. Baca URL query `?to=Nama+Tamu` & muat ucapan dari localStorage
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const toParam = params.get('to');
      if (toParam && toParam.trim() !== '') {
        const cleanName = toParam.trim();
        setNamaTamu(cleanName);
        setFormNama(cleanName);
      }
    } catch (err) {
      console.error('Gagal membaca parameter URL:', err);
    }

    try {
      const saved = localStorage.getItem('undangan_blackgold_nadia_dimas_v3');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setUcapanList(parsed);
        }
      }
    } catch (err) {
      console.error('Gagal memuat ucapan lokal:', err);
    }
  }, []);

  // 2. Kunci scroll halaman selama cover pembuka belum diklik (kecuali di mode Generator)
  useEffect(() => {
    if (isGeneratorMode) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = isOpened ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpened, isGeneratorMode]);

  // 3. Hitung mundur real-time menuju hari H
  useEffect(() => {
    const targetTime = new Date(undanganData.tanggalTargetISO).getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const diff = targetTime - now;

      if (diff <= 0) {
        setCountdown({ hari: 0, jam: 0, menit: 0, detik: 0 });
        return;
      }

      setCountdown({
        hari: Math.floor(diff / (1000 * 60 * 60 * 24)),
        jam: Math.floor((diff / (1000 * 60 * 60)) % 24),
        menit: Math.floor((diff / 1000 / 60) % 60),
        detik: Math.floor((diff / 1000) % 60),
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  // 4. Fungsi Mulai & Jeda Musik (MP3 asli dengan fallback piano lembut)
  const startAudio = async () => {
    const audio = audioRef.current;
    if (audio) {
      try {
        await audio.play();
        if (pianoEngineRef.current) pianoEngineRef.current.stop();
        setIsPlaying(true);
        return;
      } catch (err) {
        // Jika /perfect.mp3 gagal dimuat, jalankan piano romantis cadangan
      }
    }
    if (pianoEngineRef.current && pianoEngineRef.current.start()) {
      setIsPlaying(true);
    }
  };

  const stopAudio = () => {
    if (audioRef.current) audioRef.current.pause();
    if (pianoEngineRef.current) pianoEngineRef.current.stop();
    setIsPlaying(false);
  };

  const toggleMusic = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  // 5. Buka Cover Undangan & Mulai Putar Musik
  const handleBukaUndangan = () => {
    setIsOpened(true);
    startAudio();
  };

  // 6. Generator Link Google Calendar
  const getGoogleCalendarUrl = () => {
    const title = encodeURIComponent(
      `Pernikahan ${undanganData.mempelai.panggilanWanita} & ${undanganData.mempelai.panggilanPria}`
    );
    const dates = '20270328T010000Z/20270328T070000Z';
    const details = encodeURIComponent(
      `Akad Nikah & Resepsi Pernikahan ${undanganData.mempelai.wanita.namaLengkap} & ${undanganData.mempelai.pria.namaLengkap}.`
    );
    const location = encodeURIComponent(
      `${undanganData.acara.resepsi.tempat}, ${undanganData.acara.resepsi.alamat}`
    );
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
  };

  // 7. Salin Nomor Rekening / E-Wallet
  const handleCopyRekening = async (id, nomorRaw) => {
    try {
      await salinTeksKeClipboard(nomorRaw);
      setCopiedId(id);
      showToast('Nomor rekening berhasil disalin!');
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      showToast('Gagal menyalin otomatis. Silakan salin manual.');
    }
  };

  // 8. Submit Form Buku Tamu & RSVP
  const onSubmitFormUcapan = async (e) => {
    e.preventDefault();
    if (!formNama.trim() || !formPesan.trim()) {
      showToast('Mohon isi nama dan pesan ucapan terlebih dahulu.');
      return;
    }

    setIsSubmitting(true);
    const dataBaru = {
      id: `msg-${Date.now()}`,
      nama: formNama.trim(),
      kehadiran: formKehadiran,
      pesan: formPesan.trim(),
      waktu: 'Baru saja',
    };

    const res = await kirimUcapanKeServer(dataBaru);
    if (res.success) {
      setUcapanList(res.data);
      setFormPesan('');
      showToast('Terima kasih! Ucapan & doa Anda telah terkirim.');
    } else {
      showToast('Gagal menyimpan ucapan.');
    }
    setIsSubmitting(false);
  };

  // 9. Smooth Scroll dari Bottom Navigation Bar
  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#060608] relative selection:bg-[#D4AF37]/30 selection:text-[#F3E5AB]">
      {/* Google Fonts & Animasi Custom Luxury Black & Gold */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .font-serif-luxury {
          font-family: 'Playfair Display', Georgia, serif;
        }
        .font-script-luxury {
          font-family: 'Great Vibes', cursive;
        }
        .font-sans-luxury {
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
        }

        /* Efek Teks Gold Foil Shimmer */
        .text-gold-shimmer {
          background: linear-gradient(
            110deg,
            #AA7C11 0%,
            #F3E5AB 28%,
            #D4AF37 52%,
            #AA7C11 75%,
            #F3E5AB 100%
          );
          background-size: 220% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: goldShimmer 4.5s linear infinite;
        }

        /* Tombol Metalik Emas dengan Kilau Berjalan */
        .btn-gold-foil {
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, #AA7C11 0%, #F3E5AB 45%, #D4AF37 75%, #AA7C11 100%);
        }
        .btn-gold-foil::after {
          content: '';
          position: absolute;
          top: 0;
          left: -120%;
          width: 70%;
          height: 100%;
          background: linear-gradient(
            120deg,
            transparent 0%,
            rgba(255, 255, 255, 0.5) 50%,
            transparent 100%
          );
          animation: sheenSweep 3.5s ease-in-out infinite;
        }

        /* Animasi CSS aman yang selalu berakhir terlihat (opacity: 1) */
        @keyframes fadeUpSafe {
          from {
            opacity: 0.25;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-up-safe {
          animation: fadeUpSafe 0.7s ease-out both;
        }

        @keyframes goldShimmer {
          to { background-position: 220% center; }
        }
        @keyframes sheenSweep {
          0%, 60% { left: -120%; }
          100% { left: 160%; }
        }
        @keyframes spinMandala {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes swayGentle {
          0%, 100% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(2.5deg) scale(1.03); }
        }
        @keyframes goldDustFloat {
          0% {
            transform: translateY(0) translateX(0) scale(0.7);
            opacity: 0;
          }
          15% { opacity: 0.7; }
          80% { opacity: 0.45; }
          100% {
            transform: translateY(-105vh) translateX(18px) scale(1.1);
            opacity: 0;
          }
        }

        .animate-spin-mandala {
          animation: spinMandala 48s linear infinite;
        }
        .animate-spin-slow {
          animation: spinSlow 6s linear infinite;
        }
        .animate-sway {
          animation: swayGentle 5.5s ease-in-out infinite;
          transform-origin: top left;
        }
        .animate-gold-dust {
          animation: goldDustFloat 12s linear infinite;
        }
      `}</style>

      {/* Cahaya Ambient Emas Redup untuk Latar Desktop */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 18%, rgba(212, 175, 55, 0.12) 0%, rgba(6, 6, 8, 0) 60%)',
        }}
      />

      {/* JIKA URL MENGANDUNG `?kirim=1`, TAMPILKAN HALAMAN GENERATOR LINK TAMU */}
      {isGeneratorMode ? (
        <GeneratorLinkTamu showToast={showToast} />
      ) : (
        <>
          {/* Elemen Audio Latar Tersembunyi (langsung putar /perfect.mp3) */}
          <audio ref={audioRef} src={undanganData.musik.src} loop preload="none" />

          {/* Partikel Debu Emas Melayang (z-[55]) */}
          <GoldDustParticles />

          {/* =================================================================
              FRAME MOBILE-FIRST (MAX 430PX DI DESKTOP DENGAN BINGKAI EMAS)
          ================================================================= */}
          <div className="relative z-10 max-w-[430px] mx-auto min-h-screen bg-[#0B0B0D] text-[#F5F0E6] font-sans-luxury shadow-2xl sm:border-x sm:border-[#D4AF37]/25 overflow-x-hidden">
            {/* Tombol Demo Ganti Mode Paket (Dengan Foto / Tanpa Foto) */}
            {undanganData.tampilkanDemoToggle && (
              <div className="fixed top-3 left-1/2 -translate-x-1/2 z-[60] w-full max-w-[430px] px-3 pointer-events-none flex items-center">
                <button
                  type="button"
                  onClick={() => {
                    setPakaiFoto((prev) => !prev);
                    showToast(
                      !pakaiFoto
                        ? 'Mode Demo: Paket Dengan Foto'
                        : 'Mode Demo: Paket Tanpa Foto'
                    );
                  }}
                  className="pointer-events-auto inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-semibold bg-[#141417]/90 hover:bg-[#1A1A1F] text-[#F3E5AB] backdrop-blur-md border border-[#D4AF37]/45 shadow-lg transition"
                >
                  <Eye className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Mode: {pakaiFoto ? 'Dengan Foto' : 'Tanpa Foto'}</span>
                </button>
              </div>
            )}

            {/* ===============================================================
                1. COVER PEMBUKA FULLSCREEN (LOCK SCROLL + SLIDE-UP HALUS)
            =============================================================== */}
            <div
              className={`fixed inset-0 z-50 max-w-[430px] mx-auto flex flex-col justify-between items-center text-center px-6 py-11 bg-[#0B0B0D] transition-all duration-1000 ease-in-out overflow-hidden ${
                isOpened
                  ? '-translate-y-full opacity-0 pointer-events-none'
                  : 'translate-y-0 opacity-100'
              }`}
            >
              {/* Background Foto Cover dengan Overlay Elegan agar Foto Tetap Jelas */}
              {pakaiFoto && (
                <div className="absolute inset-0 z-0">
                  <SafeImage
                    src={undanganData.fotoCover}
                    alt="Cover Pernikahan Nadia & Dimas"
                    fallbackInitial="N & D"
                    className="opacity-55 scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0D]/80 via-[#0B0B0D]/45 to-[#0B0B0D]/95" />
                </div>
              )}

              {/* Watermark Mandala Emas Berputar Pelan di Belakang Cover */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none">
                <MandalaBg className="w-[330px] h-[330px] opacity-20" />
              </div>

              {/* Bingkai Garis Tipis & 4 Ornamen Sudut Emas */}
              <div className="absolute inset-3 border border-[#D4AF37]/30 rounded-2xl pointer-events-none z-0" />
              <CornerFlourish position="tl" size="w-16 h-16" opacity="opacity-85" />
              <CornerFlourish position="tr" size="w-16 h-16" opacity="opacity-85" />
              <CornerFlourish position="bl" size="w-16 h-16" opacity="opacity-85" />
              <CornerFlourish position="br" size="w-16 h-16" opacity="opacity-85" />

              {/* Header Cover + Monogram */}
              <div className="relative z-10 mt-9 space-y-2 flex flex-col items-center">
                <div className="w-14 h-14 rounded-full border border-[#D4AF37]/70 bg-[#0B0B0D]/75 backdrop-blur-sm flex items-center justify-center shadow-[0_0_24px_rgba(212,175,55,0.3)] mb-1">
                  <span className="font-serif-luxury text-base font-bold tracking-widest text-[#F3E5AB]">
                    {undanganData.mempelai.wanita.inisial}&
                    {undanganData.mempelai.pria.inisial}
                  </span>
                </div>
                <p className="text-[11px] uppercase tracking-[0.38em] text-[#F3E5AB] font-medium drop-shadow">
                  The Wedding Of
                </p>
                <h1 className="font-script-luxury text-6xl text-gold-shimmer leading-tight py-1 drop-shadow-md">
                  {undanganData.mempelai.panggilanWanita} &{' '}
                  {undanganData.mempelai.panggilanPria}
                </h1>
                <p className="text-xs tracking-[0.28em] uppercase text-[#F3E5AB] font-semibold">
                  {undanganData.tanggalTampil}
                </p>
              </div>

              {/* Blok Nama Tamu & Tombol Buka Undangan */}
              <div className="relative z-10 w-full max-w-xs space-y-5 mb-2">
                <div className="bg-[#0B0B0D]/80 backdrop-blur-md border border-[#D4AF37]/40 rounded-2xl px-5 py-4 shadow-xl">
                  <p className="text-[11px] text-[#CFC6B4] tracking-wide">
                    Kepada Yth. Bapak/Ibu/Saudara/i
                  </p>
                  <p className="font-serif-luxury text-2xl font-bold mt-1 text-[#F3E5AB] break-words">
                    {namaTamu}
                  </p>
                  <p className="text-[10px] text-[#CFC6B4]/75 mt-1">
                    Mohon maaf apabila ada kesalahan penulisan nama/gelar
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleBukaUndangan}
                  className="btn-gold-foil w-full py-3.5 px-6 rounded-full active:scale-[0.98] text-[#0B0B0D] font-bold text-sm tracking-wide shadow-[0_0_28px_rgba(212,175,55,0.45)] flex items-center justify-center gap-2 transition"
                >
                  <MailOpen className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">Buka Undangan</span>
                </button>
              </div>
            </div>

            {/* ===============================================================
                2. HERO SECTION & HITUNG MUNDUR (COUNTDOWN)
            =============================================================== */}
            <section
              id="home"
              className="relative pt-16 pb-12 px-6 text-center bg-gradient-to-b from-[#141417] via-[#0B0B0D] to-[#0B0B0D] overflow-hidden"
            >
              {/* Mandala Berputar di Belakang Hero Arch (z-0) */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 z-0 pointer-events-none">
                <MandalaBg className="w-72 h-72 opacity-20" />
              </div>

              {/* Double Ornate Arch Frame (z-10, ukuran eksplisit w-64 aspect-[3/4]) */}
              <div className="relative z-10 animate-fade-up-safe">
                <div className="mx-auto w-64 aspect-[3/4] rounded-t-full rounded-b-3xl p-2 border border-[#D4AF37]/45 bg-[#141417]/70 shadow-[0_0_35px_rgba(212,175,55,0.2)]">
                  <div className="w-full h-full rounded-t-full rounded-b-[20px] p-1 bg-gradient-to-b from-[#F3E5AB] via-[#D4AF37] to-[#AA7C11]">
                    <div className="w-full h-full rounded-t-full rounded-b-[17px] bg-[#0B0B0D] overflow-hidden relative">
                      {pakaiFoto ? (
                        <SafeImage
                          src={undanganData.fotoHeroArch}
                          alt="Nadia & Dimas Prewedding"
                          fallbackInitial="N & D"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-b from-[#1A1A1F] to-[#0B0B0D] flex flex-col items-center justify-center p-4">
                          <Sparkles className="w-5 h-5 text-[#D4AF37] mb-2" />
                          <span className="font-script-luxury text-6xl text-gold-shimmer">
                            {undanganData.mempelai.wanita.inisial} &{' '}
                            {undanganData.mempelai.pria.inisial}
                          </span>
                          <span className="text-[10px] uppercase tracking-[0.32em] text-[#CFC6B4] mt-3">
                            {undanganData.tanggalAngka}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Salam Pembuka & Kutipan QS. Ar-Rum Ayat 21 */}
              <div className="relative z-10 mt-7 space-y-3 animate-fade-up-safe">
                <p className="font-serif-luxury italic text-2xl text-[#F3E5AB]">
                  Assalamu'alaikum Wr. Wb.
                </p>
                <p className="text-xs text-[#CFC6B4] leading-relaxed max-w-xs mx-auto">
                  Dengan memohon rahmat dan ridho Allah SWT, kami mengundang
                  Bapak/Ibu/Saudara/i untuk menghadiri momen bahagia pernikahan kami.
                </p>

                <OrnateDivider />

                <div className="relative bg-[#1A1A1F] border border-[#D4AF37]/35 rounded-2xl p-6 text-center shadow-xl overflow-hidden">
                  <CornerFlourish position="tl" size="w-10 h-10" opacity="opacity-60" />
                  <CornerFlourish position="br" size="w-10 h-10" opacity="opacity-60" />
                  <p className="text-xs italic text-[#F5F0E6]/90 leading-relaxed relative z-10">
                    “Di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan
                    pasangan hidup bagimu agar kamu menemukan ketenteraman, serta
                    menumbuhkan rasa kasih dan sayang di antara kalian. Sungguh,
                    pada hal itu terdapat pelajaran bagi orang-orang yang
                    berpikir.”
                  </p>
                  <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#D4AF37] mt-3 relative z-10">
                    — QS. Ar-Rum : 21 —
                  </p>
                </div>
              </div>

              {/* Live Countdown Real-Time */}
              <div className="relative z-10 mt-8">
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#CFC6B4] mb-3">
                  Menuju Hari Bahagia
                </p>
                <div className="grid grid-cols-4 gap-2.5">
                  {[
                    { label: 'Hari', value: countdown.hari },
                    { label: 'Jam', value: countdown.jam },
                    { label: 'Menit', value: countdown.menit },
                    { label: 'Detik', value: countdown.detik },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="p-[1px] rounded-2xl bg-gradient-to-b from-[#F3E5AB]/70 via-[#D4AF37]/50 to-[#AA7C11]/30"
                    >
                      <div className="bg-[#141417] rounded-[15px] py-3 px-2">
                        <div className="font-serif-luxury text-2xl font-bold text-[#F3E5AB]">
                          {String(item.value).padStart(2, '0')}
                        </div>
                        <div className="text-[10px] uppercase tracking-wider text-[#CFC6B4] mt-0.5">
                          {item.label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tombol Simpan ke Google Calendar */}
                <a
                  href={getGoogleCalendarUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#D4AF37]/60 bg-[#1A1A1F] hover:bg-[#D4AF37] text-[#F3E5AB] hover:text-[#0B0B0D] text-xs font-semibold transition shadow-md"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Simpan ke Google Calendar</span>
                </a>
              </div>
            </section>

            {/* ===============================================================
                3. PROFIL MEMPELAI (WANITA & PRIA)
            =============================================================== */}
            <section
              id="mempelai"
              className="relative py-12 px-6 bg-[#141417] border-y border-[#D4AF37]/20 overflow-hidden"
            >
              <div className="text-center mb-7 relative z-10">
                <p className="text-[11px] uppercase tracking-[0.32em] text-[#D4AF37]">
                  Mempelai
                </p>
                <h2 className="font-serif-luxury text-3xl font-semibold text-[#F5F0E6] mt-1">
                  Pasangan Berbahagia
                </h2>
                <OrnateDivider />
              </div>

              <div className="space-y-6 relative z-10">
                {/* Kartu Mempelai Wanita */}
                <div className="relative bg-[#1A1A1F] border border-[#D4AF37]/35 rounded-3xl p-6 text-center shadow-xl overflow-hidden">
                  <CornerFlourish position="tl" size="w-11 h-11" opacity="opacity-65" />
                  <CornerFlourish position="tr" size="w-11 h-11" opacity="opacity-65" />

                  <div className="relative z-10 mx-auto w-36 h-36 mb-4 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border border-dashed border-[#D4AF37]/50 animate-spin-mandala pointer-events-none" />
                    <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-[#AA7C11] via-[#F3E5AB] to-[#D4AF37] shadow-[0_0_24px_rgba(212,175,55,0.25)]">
                      <div className="w-full h-full rounded-full overflow-hidden bg-[#0B0B0D] flex items-center justify-center">
                        {pakaiFoto ? (
                          <SafeImage
                            src={undanganData.mempelai.wanita.foto}
                            alt={undanganData.mempelai.wanita.namaLengkap}
                            fallbackInitial={undanganData.mempelai.wanita.inisial}
                          />
                        ) : (
                          <span className="font-script-luxury text-5xl text-gold-shimmer">
                            {undanganData.mempelai.wanita.inisial}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <h3 className="font-serif-luxury text-2xl font-bold text-[#F3E5AB] relative z-10">
                    {undanganData.mempelai.wanita.namaLengkap}
                  </h3>
                  <p className="text-xs text-[#CFC6B4] mt-2 leading-relaxed relative z-10">
                    {undanganData.mempelai.wanita.keteranganOrtu}
                    <br />
                    <span className="text-[#F5F0E6] font-medium">
                      {undanganData.mempelai.wanita.namaAyah} &{' '}
                      {undanganData.mempelai.wanita.namaIbu}
                    </span>
                  </p>
                  {undanganData.mempelai.wanita.instagram && (
                    <a
                      href={`https://instagram.com/${undanganData.mempelai.wanita.instagram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-10 mt-4 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0B0B0D] border border-[#D4AF37]/40 text-[11px] text-[#F3E5AB] hover:bg-[#D4AF37] hover:text-[#0B0B0D] transition"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                      <span>@{undanganData.mempelai.wanita.instagram}</span>
                    </a>
                  )}
                </div>

                {/* Simbol "&" Emas */}
                <div className="text-center font-script-luxury text-5xl text-gold-shimmer">
                  &
                </div>

                {/* Kartu Mempelai Pria */}
                <div className="relative bg-[#1A1A1F] border border-[#D4AF37]/35 rounded-3xl p-6 text-center shadow-xl overflow-hidden">
                  <CornerFlourish position="bl" size="w-11 h-11" opacity="opacity-65" />
                  <CornerFlourish position="br" size="w-11 h-11" opacity="opacity-65" />

                  <div className="relative z-10 mx-auto w-36 h-36 mb-4 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border border-dashed border-[#D4AF37]/50 animate-spin-mandala pointer-events-none" />
                    <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-[#AA7C11] via-[#F3E5AB] to-[#D4AF37] shadow-[0_0_24px_rgba(212,175,55,0.25)]">
                      <div className="w-full h-full rounded-full overflow-hidden bg-[#0B0B0D] flex items-center justify-center">
                        {pakaiFoto ? (
                          <SafeImage
                            src={undanganData.mempelai.pria.foto}
                            alt={undanganData.mempelai.pria.namaLengkap}
                            fallbackInitial={undanganData.mempelai.pria.inisial}
                          />
                        ) : (
                          <span className="font-script-luxury text-5xl text-gold-shimmer">
                            {undanganData.mempelai.pria.inisial}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <h3 className="font-serif-luxury text-2xl font-bold text-[#F3E5AB] relative z-10">
                    {undanganData.mempelai.pria.namaLengkap}
                  </h3>
                  <p className="text-xs text-[#CFC6B4] mt-2 leading-relaxed relative z-10">
                    {undanganData.mempelai.pria.keteranganOrtu}
                    <br />
                    <span className="text-[#F5F0E6] font-medium">
                      {undanganData.mempelai.pria.namaAyah} &{' '}
                      {undanganData.mempelai.pria.namaIbu}
                    </span>
                  </p>
                  {undanganData.mempelai.pria.instagram && (
                    <a
                      href={`https://instagram.com/${undanganData.mempelai.pria.instagram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-10 mt-4 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0B0B0D] border border-[#D4AF37]/40 text-[11px] text-[#F3E5AB] hover:bg-[#D4AF37] hover:text-[#0B0B0D] transition"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                      <span>@{undanganData.mempelai.pria.instagram}</span>
                    </a>
                  )}
                </div>
              </div>
            </section>

            {/* ===============================================================
                4. DETAIL ACARA (AKAD NIKAH & RESEPSI)
            =============================================================== */}
            <section id="acara" className="py-12 px-6 bg-[#0B0B0D] relative z-10">
              <div className="text-center mb-7">
                <p className="text-[11px] uppercase tracking-[0.32em] text-[#D4AF37]">
                  Rangkaian Acara
                </p>
                <h2 className="font-serif-luxury text-3xl font-semibold text-[#F5F0E6] mt-1">
                  Waktu & Lokasi
                </h2>
                <OrnateDivider />
              </div>

              <div className="space-y-5">
                {[undanganData.acara.akad, undanganData.acara.resepsi].map((item) => (
                  <div
                    key={item.judul}
                    className="relative bg-[#1A1A1F] border border-[#D4AF37]/35 rounded-3xl p-6 text-center shadow-xl overflow-hidden"
                  >
                    <CornerFlourish position="tl" size="w-11 h-11" opacity="opacity-70" />
                    <CornerFlourish position="tr" size="w-11 h-11" opacity="opacity-70" />
                    <CornerFlourish position="bl" size="w-11 h-11" opacity="opacity-70" />
                    <CornerFlourish position="br" size="w-11 h-11" opacity="opacity-70" />

                    <h3 className="font-serif-luxury text-2xl font-bold text-[#F3E5AB] relative z-10">
                      {item.judul}
                    </h3>
                    <div className="mt-4 space-y-2 text-xs text-[#CFC6B4] relative z-10">
                      <div className="flex items-center justify-center gap-2 text-[#F5F0E6] font-medium">
                        <Calendar className="w-4 h-4 text-[#D4AF37]" />
                        <span>{item.hariTanggal}</span>
                      </div>
                      <div className="flex items-center justify-center gap-2">
                        <Clock className="w-4 h-4 text-[#D4AF37]" />
                        <span>{item.waktu}</span>
                      </div>
                      <div className="pt-2.5 border-t border-[#D4AF37]/20">
                        <p className="font-semibold text-sm text-[#F5F0E6]">
                          {item.tempat}
                        </p>
                        <p className="mt-1 leading-relaxed">{item.alamat}</p>
                      </div>
                    </div>
                    <a
                      href={item.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold-foil relative z-10 mt-5 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-[#0B0B0D] text-xs font-bold transition shadow-md"
                    >
                      <MapPin className="w-3.5 h-3.5 relative z-10" />
                      <span className="relative z-10">Buka Google Maps</span>
                    </a>
                  </div>
                ))}
              </div>
            </section>

            {/* ===============================================================
                5. GALERI FOTO PREWEDDING / KISAH CINTA (KONDISIONAL `pakaiFoto`)
            =============================================================== */}
            <section
              id="galeri"
              className="py-12 px-6 bg-[#141417] border-y border-[#D4AF37]/20 relative z-10"
            >
              {pakaiFoto ? (
                <>
                  <div className="text-center mb-7">
                    <p className="text-[11px] uppercase tracking-[0.32em] text-[#D4AF37]">
                      Galeri Kenangan
                    </p>
                    <h2 className="font-serif-luxury text-3xl font-semibold text-[#F5F0E6] mt-1">
                      Momen Bahagia
                    </h2>
                    <OrnateDivider />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {undanganData.galeri.map((foto) => (
                      <button
                        key={foto.id}
                        type="button"
                        onClick={() => setLightboxImg(foto)}
                        className="group relative w-full aspect-[3/4] rounded-2xl overflow-hidden border border-[#D4AF37]/35 bg-[#1A1A1F] shadow-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                      >
                        <SafeImage
                          src={foto.url}
                          alt={foto.caption}
                          fallbackInitial="N & D"
                          className="group-hover:scale-105 transition duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/80 via-transparent to-transparent flex items-end p-2.5">
                          <span className="text-[11px] text-[#F3E5AB] font-medium text-left leading-snug">
                            {foto.caption}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <div className="text-center mb-7">
                    <p className="text-[11px] uppercase tracking-[0.32em] text-[#D4AF37]">
                      Perjalanan Cinta
                    </p>
                    <h2 className="font-serif-luxury text-3xl font-semibold text-[#F5F0E6] mt-1">
                      Kisah Cinta Singkat
                    </h2>
                    <OrnateDivider />
                  </div>

                  <div className="relative pl-6 space-y-5 before:content-[''] before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[1.5px] before:bg-gradient-to-b before:from-[#F3E5AB] before:via-[#D4AF37] before:to-transparent">
                    {undanganData.kisahCinta.map((kisah) => (
                      <div
                        key={kisah.tahun}
                        className="relative bg-[#1A1A1F] border border-[#D4AF37]/30 rounded-2xl p-5 shadow-lg"
                      >
                        <span className="absolute -left-[22px] top-5 w-3.5 h-3.5 rounded-full bg-[#F3E5AB] border-2 border-[#AA7C11] shadow-[0_0_10px_rgba(212,175,55,0.8)]" />
                        <span className="inline-block text-[10px] font-bold tracking-[0.2em] uppercase px-2.5 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#F3E5AB] border border-[#D4AF37]/40">
                          {kisah.tahun}
                        </span>
                        <h3 className="font-serif-luxury text-xl font-bold text-[#F3E5AB] mt-2">
                          {kisah.judul}
                        </h3>
                        <p className="text-xs text-[#CFC6B4] leading-relaxed mt-1">
                          {kisah.cerita}
                        </p>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </section>

            {/* ===============================================================
                6. AMPLOP DIGITAL (KARTU VIP BLACK-GOLD: BCA, BRI, DANA)
            =============================================================== */}
            <section id="hadiah" className="py-12 px-6 bg-[#0B0B0D] relative z-10">
              <div className="text-center mb-7">
                <p className="text-[11px] uppercase tracking-[0.32em] text-[#D4AF37]">
                  Tanda Kasih
                </p>
                <h2 className="font-serif-luxury text-3xl font-semibold text-[#F5F0E6] mt-1">
                  Amplop Digital
                </h2>
                <OrnateDivider />
                <p className="text-xs text-[#CFC6B4] leading-relaxed max-w-xs mx-auto">
                  Doa restu Anda merupakan karunia terindah bagi kami. Namun jika
                  berkenan memberikan tanda kasih, dapat disalurkan melalui rekening
                  berikut:
                </p>
              </div>

              <div className="space-y-4">
                {undanganData.amplopDigital.map((rek) => (
                  <div
                    key={rek.id}
                    className="rounded-2xl p-5 bg-gradient-to-br from-[#23232B] via-[#141417] to-[#0B0B0D] border border-[#D4AF37]/45 shadow-xl"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <span className="text-sm font-extrabold tracking-wider text-[#F3E5AB] block">
                          {rek.bank}
                        </span>
                        <span className="text-[10px] tracking-[0.22em] text-[#CFC6B4]/75">
                          {rek.tipe}
                        </span>
                      </div>
                      {/* Chip Emas SVG */}
                      <svg viewBox="0 0 44 32" className="w-10 h-7">
                        <defs>
                          <linearGradient id={`chip-${rek.id}`} x1="0" y1="0" x2="44" y2="32">
                            <stop offset="0%" stopColor="#F3E5AB" />
                            <stop offset="50%" stopColor="#D4AF37" />
                            <stop offset="100%" stopColor="#AA7C11" />
                          </linearGradient>
                        </defs>
                        <rect
                          x="1"
                          y="1"
                          width="42"
                          height="30"
                          rx="5"
                          fill={`url(#chip-${rek.id})`}
                          stroke="#F3E5AB"
                          strokeWidth="1"
                        />
                        <path
                          d="M1 11 H43 M1 21 H43 M15 1 V31 M29 1 V31"
                          stroke="#0B0B0D"
                          strokeOpacity="0.35"
                          strokeWidth="1"
                        />
                      </svg>
                    </div>

                    <p className="font-mono text-lg tracking-widest text-[#F5F0E6] font-semibold">
                      {rek.nomor}
                    </p>
                    <p className="text-xs text-[#CFC6B4] mt-1">
                      a.n.{' '}
                      <span className="text-[#F3E5AB] font-medium">
                        {rek.atasNama}
                      </span>
                    </p>

                    <button
                      type="button"
                      onClick={() => handleCopyRekening(rek.id, rek.nomorRaw)}
                      className="mt-4 w-full py-2.5 px-4 rounded-xl bg-[#0B0B0D]/80 hover:bg-[#D4AF37] border border-[#D4AF37]/50 text-[#F3E5AB] hover:text-[#0B0B0D] text-xs font-semibold flex items-center justify-center gap-2 transition"
                    >
                      {copiedId === rek.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Nomor Disalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Salin Nomor</span>
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* ===============================================================
                7. BUKU TAMU & RSVP (UCAPAN DOA)
            =============================================================== */}
            <section
              id="ucapan"
              className="py-12 px-6 bg-[#141417] border-t border-[#D4AF37]/20 relative z-10"
            >
              <div className="text-center mb-7">
                <p className="text-[11px] uppercase tracking-[0.32em] text-[#D4AF37]">
                  Buku Tamu & RSVP
                </p>
                <h2 className="font-serif-luxury text-3xl font-semibold text-[#F5F0E6] mt-1">
                  Kirim Ucapan & Doa
                </h2>
                <OrnateDivider />
              </div>

              <form
                onSubmit={onSubmitFormUcapan}
                className="bg-[#1A1A1F] border border-[#D4AF37]/35 rounded-3xl p-5 space-y-4 shadow-xl"
              >
                <div>
                  <label className="block text-xs font-medium text-[#CFC6B4] mb-1.5">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    value={formNama}
                    onChange={(e) => setFormNama(e.target.value)}
                    placeholder="Masukkan nama Anda..."
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0B0D] border border-[#D4AF37]/30 text-xs text-[#F5F0E6] placeholder:text-[#CFC6B4]/40 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#CFC6B4] mb-1.5">
                    Konfirmasi Kehadiran
                  </label>
                  <select
                    value={formKehadiran}
                    onChange={(e) => setFormKehadiran(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0B0D] border border-[#D4AF37]/30 text-xs text-[#F5F0E6] focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="Hadir">Hadir</option>
                    <option value="Tidak Hadir">Tidak Hadir</option>
                    <option value="Masih Ragu">Masih Ragu</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#CFC6B4] mb-1.5">
                    Pesan & Doa Restu
                  </label>
                  <textarea
                    rows="3"
                    value={formPesan}
                    onChange={(e) => setFormPesan(e.target.value)}
                    placeholder="Tuliskan ucapan & doa terbaik untuk mempelai..."
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0B0D] border border-[#D4AF37]/30 text-xs text-[#F5F0E6] placeholder:text-[#CFC6B4]/40 focus:outline-none focus:border-[#D4AF37] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-gold-foil w-full py-3 px-5 rounded-xl disabled:opacity-60 text-[#0B0B0D] text-xs font-bold flex items-center justify-center gap-2 transition shadow-md"
                >
                  <Send className="w-3.5 h-3.5 relative z-10" />
                  <span className="relative z-10">
                    {isSubmitting ? 'Mengirim...' : 'Kirim Ucapan'}
                  </span>
                </button>
              </form>

              {/* Daftar Ucapan */}
              <div className="mt-6 space-y-3 max-h-96 overflow-y-auto pr-1">
                {ucapanList.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#1A1A1F] border border-[#D4AF37]/25 rounded-2xl p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#F3E5AB]">
                        {item.nama}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          item.kehadiran === 'Hadir'
                            ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-700/50'
                            : item.kehadiran === 'Tidak Hadir'
                            ? 'bg-rose-950/80 text-rose-300 border border-rose-700/50'
                            : 'bg-amber-950/80 text-amber-300 border border-amber-700/50'
                        }`}
                      >
                        {item.kehadiran === 'Hadir' && (
                          <CheckCircle2 className="w-3 h-3" />
                        )}
                        {item.kehadiran === 'Tidak Hadir' && (
                          <XCircle className="w-3 h-3" />
                        )}
                        {item.kehadiran === 'Masih Ragu' && (
                          <HelpCircle className="w-3 h-3" />
                        )}
                        {item.kehadiran}
                      </span>
                    </div>
                    <p className="text-xs text-[#CFC6B4] leading-relaxed">
                      {item.pesan}
                    </p>
                    <p className="text-[10px] text-[#CFC6B4]/50">{item.waktu}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ===============================================================
                8. FOOTER & WATERMARK BRAND + LINK ORDER WHATSAPP (pb-40)
            =============================================================== */}
            <footer className="relative z-10 pt-10 pb-40 px-6 text-center bg-[#0B0B0D] border-t border-[#D4AF37]/20">
              <div className="mx-auto w-14 h-14 rounded-full border border-[#D4AF37]/50 bg-[#141417] flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                <span className="font-serif-luxury text-base font-bold tracking-widest text-[#F3E5AB]">
                  {undanganData.mempelai.wanita.inisial}&
                  {undanganData.mempelai.pria.inisial}
                </span>
              </div>

              <p className="text-xs text-[#CFC6B4] leading-relaxed max-w-xs mx-auto">
                Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
                Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
              </p>
              <p className="font-script-luxury text-5xl text-gold-shimmer mt-4">
                {undanganData.mempelai.panggilanWanita} &{' '}
                {undanganData.mempelai.panggilanPria}
              </p>
              <OrnateDivider />

              {/* Blok Watermark Brand & Tombol WhatsApp Pembuat Undangan */}
              <div className="mt-4 flex flex-col items-center gap-2.5">
                <p className="text-[11px] text-[#CFC6B4]/65 flex items-center justify-center gap-1">
                  <span>Dibuat dengan</span>
                  <Heart className="w-3 h-3 text-[#D4AF37] fill-[#D4AF37]" />
                  <span>oleh</span>
                  <a
                    href={waOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F3E5AB] font-semibold underline decoration-[#D4AF37]/50 underline-offset-4 hover:text-[#D4AF37] transition"
                  >
                    {undanganData.brandPembuat}
                  </a>
                </p>

                {/* Tombol CTA Order via WhatsApp */}
                <a
                  href={waOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#141417] hover:bg-[#D4AF37] border border-[#D4AF37]/45 text-[10px] font-semibold text-[#F3E5AB] hover:text-[#0B0B0D] transition shadow-md"
                >
                  <MessageCircle className="w-3 h-3" />
                  <span>Pesan Undangan Digital</span>
                </a>
              </div>
            </footer>

            {/* ===============================================================
                9. TOMBOL MUSIK MELAYANG (MUNGIL DI POJOK KANAN BAWAH)
            =============================================================== */}
            {isOpened && (
              <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 w-full max-w-[430px] px-4 pointer-events-none flex items-center justify-end">
                <div className="relative pointer-events-auto">
                  {/* Efek gelombang berdenyut saat musik sedang diputar */}
                  {isPlaying && (
                    <span className="absolute inset-0 rounded-full bg-[#D4AF37]/50 animate-ping" />
                  )}
                  <button
                    type="button"
                    onClick={toggleMusic}
                    aria-label={isPlaying ? 'Jeda Musik' : 'Putar Musik'}
                    className={`relative w-11 h-11 rounded-full bg-gradient-to-br from-[#F3E5AB] via-[#D4AF37] to-[#AA7C11] text-[#0B0B0D] shadow-[0_0_20px_rgba(212,175,55,0.5)] flex items-center justify-center border-2 border-[#F3E5AB] transition ${
                      isPlaying ? 'animate-spin-slow' : ''
                    }`}
                  >
                    {isPlaying ? (
                      <Music className="w-5 h-5" />
                    ) : (
                      <VolumeX className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* ===============================================================
                10. BOTTOM NAVIGATION BAR (6 MENU)
            =============================================================== */}
            {isOpened && (
              <nav className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-20px)] max-w-[410px] bg-[#141417]/90 backdrop-blur-lg border border-[#D4AF37]/40 rounded-2xl px-1.5 py-2 shadow-2xl">
                <ul className="grid grid-cols-6 gap-0.5">
                  {[
                    { id: 'home', label: 'Home', icon: Home },
                    { id: 'mempelai', label: 'Mempelai', icon: Users },
                    { id: 'acara', label: 'Acara', icon: Calendar },
                    { id: 'galeri', label: 'Galeri', icon: ImageIcon },
                    { id: 'hadiah', label: 'Hadiah', icon: Gift },
                    { id: 'ucapan', label: 'Ucapan', icon: MessageCircle },
                  ].map((nav) => {
                    const IconComp = nav.icon;
                    const isActive = activeSection === nav.id;
                    return (
                      <li key={nav.id}>
                        <button
                          type="button"
                          onClick={() => scrollToSection(nav.id)}
                          className={`w-full py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 transition ${
                            isActive
                              ? 'bg-[#D4AF37]/25 text-[#F3E5AB]'
                              : 'text-[#CFC6B4]/75 hover:text-[#F3E5AB]'
                          }`}
                        >
                          <IconComp className="w-3.5 h-3.5" />
                          <span className="text-[9px] font-medium">
                            {nav.label}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            )}

            {/* ===============================================================
                MODAL LIGHTBOX GALERI FOTO
            =============================================================== */}
            {lightboxImg && (
              <div
                onClick={() => setLightboxImg(null)}
                className="fixed inset-0 z-[70] bg-[#060608]/92 backdrop-blur-sm flex items-center justify-center p-4"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-sm w-full bg-[#141417] border border-[#D4AF37]/45 rounded-2xl overflow-hidden shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxImg(null)}
                    aria-label="Tutup Foto"
                    className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-[#0B0B0D]/80 text-[#F3E5AB] border border-[#D4AF37]/45 flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#0B0B0D] transition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="w-full aspect-[3/4] bg-[#0B0B0D]">
                    <SafeImage
                      src={lightboxImg.url}
                      alt={lightboxImg.caption}
                      fallbackInitial="N & D"
                    />
                  </div>
                  <div className="p-3 text-center text-xs text-[#F3E5AB] font-medium">
                    {lightboxImg.caption}
                  </div>
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {/* =====================================================================
          TOAST NOTIFIKASI EMAS (AKTIF DI UNDANGAN MAUPUN HALAMAN GENERATOR)
      ===================================================================== */}
      {toastMsg && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-[80] px-4 py-2.5 rounded-full bg-gradient-to-r from-[#AA7C11] via-[#F3E5AB] to-[#D4AF37] text-[#0B0B0D] text-xs font-bold shadow-[0_0_25px_rgba(212,175,55,0.5)] whitespace-nowrap">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
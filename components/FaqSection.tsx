'use client';

import {useState} from 'react';
import {ChevronDown} from 'lucide-react';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First item open like screenshot

  const faqs = [
    {
      q: 'Siapa saja yang boleh bergabung di Barter Up!?',
      a: 'Siapa saja yang ingin belajar dan bertumbuh! Mulai dari profesional korporat, freelancer, digital marketer, desainer, developer, hingga owner business yang ingin memperluas network dan ilmu. Peserta kami datang dari berbagai industri — justru di situlah serunya: kamu akan dapat insight segar dari orang-orang di luar bidangmu, yang sering kali nggak kepikiran sebelumnya.',
    },
    {
      q: 'Bagaimana sistem "barter" expertise di Barter Up!?',
      a: 'Di Barter Up!, setiap orang adalah guru sekaligus murid. Sebelum sesi dimulai, kamu mengisi pemetaan singkat tentang keahlian yang kamu kuasai dan tantangan yang sedang kamu hadapi. Saat networking, kamu akan duduk di meja kecil berisi 5–7 orang yang sudah kami pasangkan berdasarkan kebutuhan dan keahlian masing-masing — jadi obrolannya langsung nyambung dan solutif, bukan basa-basi. Kamu pulang membawa insight baru, sekaligus jadi orang yang membantu peserta lain bertumbuh.',
    },
    {
      q: 'Apakah saya harus sudah punya bisnis sendiri untuk ikut?',
      a: 'Sama sekali enggak wajib. Peserta Barter Up! sangat beragam: ada karyawan, freelancer, job seeker, founder, owner UMKM, bahkan beberapa yang masih sekolah atau kuliah. Yang penting bukan jabatanmu, tapi kemauan untuk belajar, berbagi, dan berkenalan dengan orang baru.',
    },
    {
      q: 'Seberapa sering meetup diadakan dan di mana lokasinya?',
      a: 'Acara networking utama kami diadakan 1 kali setiap bulan di area Jakarta Pusat atau Jakarta Selatan, biasanya di akhir pekan supaya nyaman untuk yang bekerja. Di luar acara bulanan, ada juga pertemuan khusus member yang sifatnya occasional — misalnya workshop tematik atau sesi belajar bareng. Detail lokasi selalu kami umumkan saat pendaftaran dibuka.',
    },
    {
      q: 'Bagaimana cara daftar event Barter Up!?',
      a: 'Gampang banget! Pendaftaran dibuka sekitar 2 minggu sebelum hari-H lewat form registrasi yang kami bagikan di website ini dan Instagram @barterup.id. Alurnya:\n1. Isi form registrasi dengan data dirimu dan topik yang ingin kamu pelajari.\n2. Lakukan pembayaran sesuai harga periode yang sedang berlaku (Pre-Registration, Early Bird, atau Normal), lalu unggah bukti transfernya di form yang sama.\n3. Setelah pembayaranmu terverifikasi, kamu akan menerima email konfirmasi berisi nomor tiket dan detail acara — simpan email itu baik-baik ya.\n4. Datang di hari-H, check-in dengan nama atau nomor tiketmu, dan siap-siap networking!\nKuota tiap event kami batasi supaya sesi meja kecilnya tetap intim dan berkualitas, jadi kalau sudah sreg, jangan tunggu sampai kuotanya habis ya.',
    },
    {
      q: 'Apakah bergabung dengan komunitas Barter Up! gratis?',
      a: 'Ada dua pintunya. Pertama, mailing list kami gratis untuk siapa saja — daftar lewat website ini dan kamu akan jadi yang pertama tahu setiap kali pendaftaran event dibuka, termasuk info harga paling hemat. Kedua, untuk jadi member komunitas (termasuk masuk grup WhatsApp Barter Up!), kamu perlu ikut minimal 1 event kami dulu. Kenapa? Karena komunitas ini dibangun dari pertemuan nyata: semua member sudah pernah ketemu dan ngobrol langsung, jadi grupnya aktif, hangat, dan bebas spam.',
    },
    {
      q: 'Berapa harga tiket event Barter Up!?',
      a: 'Harga tiket berbeda di tiap event tergantung tema dan venue, dan ada 3 periode pendaftaran: Pre-Registration khusus untuk komunitas (paling hemat, biasanya dibuka 48 jam pertama), Early Bird, lalu Normal sampai hari-H atau kuota habis. Harga yang sedang berlaku selalu tertera jelas di form registrasi — jadi makin cepat kamu daftar, makin hemat. Tiketmu sudah termasuk sesi networking terstruktur dan kesempatan kenalan dengan puluhan profesional serta owner bisnis dalam satu ruangan.',
    },
    {
      q: 'Saya datang sendiri, apakah akan canggung?',
      a: 'Tenang, kamu nggak sendirian — kebanyakan peserta kami juga datang sendiri! Beda dengan networking bebas yang sering bikin bingung mau ngobrol sama siapa, di Barter Up! kamu langsung duduk di meja kecil yang sudah kami atur isinya, dengan fasilitator yang memandu jalannya obrolan. Jadi sejak menit pertama kamu sudah punya teman ngobrol, dan pulangnya bawa kenalan baru dari berbagai industri.',
    },
    {
      q: 'Event-nya pakai bahasa apa?',
      a: 'Mayoritas event kami menggunakan bahasa Indonesia santai, jadi semua orang bisa ikut ngobrol dengan nyaman. Sesekali kami mengadakan sesi English Networking untuk yang ingin melatih bahasa Inggris sambil networking — sesi seperti ini selalu ditandai jelas di judul event-nya, dan tetap ramah untuk semua level, nggak perlu takut salah grammar.',
    },
    {
      q: 'Kalau saya berhalangan hadir setelah daftar, bagaimana?',
      a: 'Kabari kami secepatnya lewat DM Instagram @barterup.id atau email ke hello@barterup.id ya, supaya seat-mu bisa kami tawarkan ke peserta lain di waiting list. Perlu diketahui, tiket yang sudah dibeli tidak dapat di-refund untuk pembatalan dari pihak peserta, karena kuota dan persiapan acara sudah kami kunci berdasarkan jumlah pendaftar. Jadi pastikan jadwalmu kosong sebelum mendaftar ya.',
    },
    {
      q: 'Kapan event berikutnya?',
      a: 'Setelah rangkaian event 2026 selesai, kami akan kembali dengan event networking berikutnya di Februari 2027 — dengan tema dan pembicara baru yang sedang kami siapkan. Supaya nggak ketinggalan, join mailing list gratis di website ini atau follow Instagram @barterup.id; info pendaftaran dan harga Pre-Registration akan kami umumkan di sana lebih dulu.',
    },
    {
      q: 'Saya mau kolaborasi / sponsor / menawarkan venue, bagaimana caranya?',
      a: 'Wah, senang sekali dengarnya! Barter Up! terbuka untuk kolaborasi venue, sponsor, brand activation, maupun pembicara. Langkah pertamanya: kirim proposal kolaborasimu lewat bit.ly/HelloBarterUp. Tim kami akan meninjau proposalmu dan menghubungimu untuk diskusi langkah berikutnya. Sampai ketemu di proposalmu!',
    },
  ];

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-14 md:py-24 bg-[#F8FAFC]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <div className="text-xs sm:text-sm font-bold text-[#3B72EA] tracking-widest uppercase mb-2">
            QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-extrabold text-[#0B2559] tracking-tight">
            FAQ
          </h2>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl md:rounded-3xl border border-slate-200/90 shadow-2xs overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-[#0B2559] hover:text-blue-600 transition-colors focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="leading-snug">{faq.q}</span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-blue-600 bg-blue-50' : 'text-slate-400 bg-slate-50'
                    }`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed font-normal border-t border-slate-50 animate-in fade-in duration-200">
                    <p className="whitespace-pre-line">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

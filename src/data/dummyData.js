export const coursesData = [
  { id: '1', nama: 'PEMROGRAMAN MOBILE', kode: 'IF-601', sks: 3, dosen: 'PANJI RACHMAT SETIAWAN, S.Kom, MMSI' },
  { id: '2', nama: 'BIG DATA', kode: 'IF-602', sks: 3, dosen: 'Dr. Ir. EVIZAL, ST., M.Eng' },
  { id: '3', nama: 'KOMPUTASI AWAN', kode: 'IF-603', sks: 3, dosen: 'RIZDQI AKBAR RAMADHAN, S.Kom, M.Kom' },
  { id: '4', nama: 'INTERAKSI MANUSIA DAN KOMPUTER', kode: 'IF-604', sks: 3, dosen: 'ANA YULIANTI, ST , M.Kom' },
  { id: '5', nama: 'MACHINE LEARNING', kode: 'IF-605', sks: 3, dosen: 'AUSE LABELLAPANSA, ST., M.Cs., M.Kom' },
  { id: '6', nama: 'ROUTING & SWITCHING', kode: 'IF-606', sks: 3, dosen: 'YUDHI ARTA, ST., M.Kom' },
  { id: '7', nama: 'NATURAL LANGUAGE PROCESSING', kode: 'IF-607', sks: 3, dosen: 'Dr. ARBI HAZA NASUTION, B.IT (Hons). M.IT' },
  { id: '8', nama: 'SENSOR JARINGAN NIRKABEL', kode: 'IF-608', sks: 3, dosen: 'Dr. Ir. EVIZAL, ST., M.Eng' },
];

export const meetingsData = [
  { id: '1', matkul: 'PEMROGRAMAN MOBILE', pertemuan: 1, topik: 'Pengenalan React Native & Expo', tanggal: '4 Mar 2026' },
  { id: '2', matkul: 'BIG DATA', pertemuan: 1, topik: 'Pengantar Big Data & Karakteristik 5V', tanggal: '4 Mar 2026' },
  { id: '3', matkul: 'KOMPUTASI AWAN', pertemuan: 1, topik: 'Konsep Dasar Cloud Computing', tanggal: '5 Mar 2026' },
  { id: '4', matkul: 'INTERAKSI MANUSIA DAN KOMPUTER', pertemuan: 1, topik: 'Prinsip Dasar UI/UX', tanggal: '5 Mar 2026' },
  { id: '5', matkul: 'MACHINE LEARNING', pertemuan: 1, topik: 'Supervised vs Unsupervised Learning', tanggal: '6 Mar 2026' },
  { id: '6', matkul: 'ROUTING & SWITCHING', pertemuan: 1, topik: 'Konsep Dasar Routing Protokol', tanggal: '6 Mar 2026' },
  { id: '7', matkul: 'NATURAL LANGUAGE PROCESSING', pertemuan: 1, topik: 'Pengenalan Pemrosesan Bahasa Alami', tanggal: '7 Mar 2026' },
  { id: '8', matkul: 'PEMROGRAMAN MOBILE', pertemuan: 2, topik: 'State, Props, & Hooks di React Native', tanggal: '11 Mar 2026' },
  { id: '9', matkul: 'BIG DATA', pertemuan: 2, topik: 'Hadoop Ecosystem & MapReduce', tanggal: '11 Mar 2026' },
  { id: '10', matkul: 'KOMPUTASI AWAN', pertemuan: 2, topik: 'IaaS, PaaS, dan SaaS (Lanjutan)', tanggal: '12 Mar 2026' },
];

export const scheduleData = [
  {
    title: 'Senin',
    data: [
      { id: '1', matkul: 'BIG DATA (Teori)', ruang: '3C.2.07-TEKNIK C', waktu: '08:45 - 10:25' },
      { id: '2', matkul: 'PEMROGRAMAN MOBILE (Praktikum)', ruang: 'Mobile Lab - TEKNIK D', waktu: '13:00 - 14:40' },
    ],
  },
  {
    title: 'Selasa',
    data: [
      { id: '3', matkul: 'KOMPUTASI AWAN (Teori)', ruang: '3C.2.05-TEKNIK C', waktu: '07:00 - 08:40' },
      { id: '4', matkul: 'INTERAKSI MANUSIA DAN KOMPUTER (Teori)', ruang: '3C.3.15-TEKNIK D', waktu: '08:45 - 11:15' },
      { id: '5', matkul: 'PEMROGRAMAN MOBILE (Teori)', ruang: '3C.2.07-TEKNIK C', waktu: '13:00 - 14:40' },
    ],
  },
  {
    title: 'Rabu',
    data: [
      { id: '6', matkul: 'MACHINE LEARNING (Teori)', ruang: '3A.1.09-TEKNIK A', waktu: '08:45 - 10:25' },
      { id: '7', matkul: 'NATURAL LANGUAGE PROCESSING (Teori)', ruang: '3C.1.03-TEKNIK C', waktu: '10:30 - 12:10' },
      { id: '8', matkul: 'ROUTING & SWITCHING (Teori)', ruang: '3C.2.08-TEKNIK C', waktu: '13:00 - 14:40' },
    ],
  },
  {
    title: 'Kamis',
    data: [
      { id: '9', matkul: 'MACHINE LEARNING (Praktikum)', ruang: 'AI LAB TEKNIK D', waktu: '07:00 - 08:40' },
      { id: '10', matkul: 'ROUTING & SWITCHING (Praktikum)', ruang: 'Network Computer LAB-TEKNIK', waktu: '08:45 - 10:25' },
      { id: '11', matkul: 'BIG DATA (Praktikum)', ruang: 'AI LAB TEKNIK D', waktu: '10:30 - 12:10' },
      { id: '12', matkul: 'SENSOR JARINGAN NIRKABEL (Praktikum)', ruang: 'Network Computer LAB-TEKNIK', waktu: '13:00 - 14:40' },
    ],
  },
  {
    title: 'Jumat',
    data: [
      { id: '13', matkul: 'NATURAL LANGUAGE PROCESSING (Praktikum)', ruang: 'AI LAB-TEKNIK D', waktu: '07:00 - 08:40' },
      { id: '14', matkul: 'KOMPUTASI AWAN (Praktikum)', ruang: 'Computer System LAB TEKNIK', waktu: '13:30 - 15:10' },
      { id: '15', matkul: 'SENSOR JARINGAN NIRKABEL (Teori)', ruang: '3C 2.06-TEKNIK C', waktu: '15:15 - 16:55' },
    ],
  },
];
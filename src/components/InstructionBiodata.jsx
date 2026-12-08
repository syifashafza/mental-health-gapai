import React, { useState } from "react";

export default function InstructionBiodata({ onStartTest }) {
  const [biodata, setBiodata] = useState({
    fullName: "",
    age: "",
    gender: "Perempuan",
    division: "",
    whatsapp: "",
    email: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBiodata((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !biodata.fullName.trim() ||
      !biodata.age ||
      !biodata.division.trim() ||
      !biodata.whatsapp.trim()
    ) {
      setError("Mohon lengkapi seluruh kolom biodata yang bertanda wajib (*).");
      return;
    }
    onStartTest(biodata);
  };

  return (
    <div className="container page-section">
      <div className="hero-banner">
        <span className="hero-pill">
          Standar WHO-5 &amp; Asesmen Psikologis PT Gapai Cita Rahardjo
        </span>
        <h2>Mental Health Test by Gapai Mentorship</h2>
        <p>
          Evaluasi terstandar untuk mengukur <strong>Kondisi Emosi &amp; Psikologis</strong>,{" "}
          <strong>Sikap &amp; Kepribadian</strong>, serta{" "}
          <strong>Mental &amp; Kognitif</strong> karyawan dan kandidat.
        </p>
      </div>

      <div className="grid-two-col">
        <div className="card instruction-card">
          <div className="card-header">
            <span className="step-badge">Panduan</span>
            <h3>Instruksi Pengisian Biodata &amp; Pengerjaan Tes</h3>
          </div>

          <ol className="instruction-list">
            <li>
              <strong>Lengkapi Biodata:</strong> Isi nama lengkap, usia, jenis kelamin,
              divisi/posisi (atau status pelamar/magang), serta kontak aktif pada formulir di samping.
            </li>
            <li>
              <strong>3 Pilar Penilaian (20 Soal):</strong> Tes mencakup 14 indikator
              terstandar (<em>WHO-5, DASS-21, IPIP Big Five, Rosenberg, BIS-11, &amp; CFQ</em>)
              yang terbagi dalam aspek Emosi, Kepribadian, dan Kognitif.
            </li>
            <li>
              <strong>Durasi Pengerjaan 5 Menit:</strong> Waktu pengerjaan adalah{" "}
              <strong>05:00 menit</strong> sejak tombol <em>Mulai Tes Sekarang</em> ditekan.
              Sistem akan menyimpan jawaban secara otomatis saat waktu berakhir.
            </li>
            <li>
              <strong>Objektivitas Jawaban:</strong> Pilih skala yang paling sesuai dengan
              kondisi dan kebiasaan Anda dalam <strong>2 minggu terakhir</strong>.
            </li>
            <li>
              <strong>Akses Hasil Khusus Admin:</strong> Skor akhir dan pemetaan 14
              parameter evaluasi bersifat rahasia dan hanya dapat diakses oleh{" "}
              <strong>Admin / HRD PT Gapai Cita Rahardjo</strong>.
            </li>
          </ol>

          <div className="info-callout">
            <strong>Kesiapan Simulasi:</strong> Pastikan Anda berada di lingkungan kondusif
            sebelum memulai hitungan mundur 5 menit.
          </div>
        </div>

        <div className="card form-card">
          <div className="card-header">
            <span className="step-badge">Langkah 1</span>
            <h3>Formulir Biodata Peserta</h3>
          </div>

          {error && <div className="alert-error">{error}</div>}

          <form onSubmit={handleSubmit} className="biodata-form">
            <div className="form-group">
              <label htmlFor="fullName">Nama Lengkap *</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="Contoh: Syifa Azzahra"
                value={biodata.fullName}
                onChange={handleChange}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="age">Usia (Tahun) *</label>
                <input
                  id="age"
                  name="age"
                  type="number"
                  min="17"
                  max="65"
                  placeholder="Contoh: 23"
                  value={biodata.age}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="gender">Jenis Kelamin *</label>
                <select
                  id="gender"
                  name="gender"
                  value={biodata.gender}
                  onChange={handleChange}
                >
                  <option value="Perempuan">Perempuan</option>
                  <option value="Laki-laki">Laki-laki</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="division">Divisi / Posisi / Status *</label>
              <input
                id="division"
                name="division"
                type="text"
                placeholder="Contoh: Web Dev & IT Creative / Magang"
                value={biodata.division}
                onChange={handleChange}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="whatsapp">Nomor WhatsApp *</label>
                <input
                  id="whatsapp"
                  name="whatsapp"
                  type="tel"
                  placeholder="0812xxxxxxxx"
                  value={biodata.whatsapp}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email (Opsional)</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="nama@email.com"
                  value={biodata.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-block btn-lg">
              Mulai Tes Sekarang (Durasi 05:00) →
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
import React from "react";
import { QUESTIONS } from "../data/testData";
import { formatTime } from "../utils/scoring";

export default function ThankYouPage({ lastSubmission, onBackHome }) {
  const isAutoSubmitted = Boolean(lastSubmission?.autoSubmitted);
  const answeredCount = Object.keys(lastSubmission?.answers || {}).length;

  return (
    <div className="container page-section centered-page">
      <div className="card thankyou-card">
        {isAutoSubmitted && (
          <div className="timeout-banner" role="alert">
            <strong>⏰ Waktu Pengerjaan Telah Habis (05:00)</strong>
            <p>
              Batas waktu tes telah berakhir. Sistem secara otomatis menyimpan dan
              mengirimkan <strong>{answeredCount} dari {QUESTIONS.length} jawaban</strong> yang
              telah Anda isi.
            </p>
          </div>
        )}

        <div className="success-icon">✓</div>
        <h2>Terima Kasih, {lastSubmission?.biodata?.fullName || "Peserta"}!</h2>
        <p className="thankyou-lead">
          Jawaban <strong>Mental Health Test by Gapai Mentorship</strong> Anda telah
          berhasil direkam ke dalam sistem.
        </p>

        <div className="receipt-box">
          <div className="receipt-row">
            <span>Divisi / Posisi</span>
            <strong>{lastSubmission?.biodata?.division}</strong>
          </div>
          <div className="receipt-row">
            <span>Soal Terjawab</span>
            <strong>
              {answeredCount} / {QUESTIONS.length} Soal
            </strong>
          </div>
          <div className="receipt-row">
            <span>Waktu Pengerjaan</span>
            <strong>{formatTime(lastSubmission?.durationUsed || 0)} menit</strong>
          </div>
          <div className="receipt-row">
            <span>Status Pengiriman</span>
            <strong>
              {isAutoSubmitted
                ? "Terkirim Otomatis (Waktu Habis)"
                : "Terkirim Lengkap"}
            </strong>
          </div>
        </div>

        <div className="confidential-note">
          <strong>Informasi Kerahasiaan:</strong> Sesuai kebijakan evaluasi{" "}
          <strong>PT Gapai Cita Rahardjo</strong>, hasil skor dan parameter analisis
          bersifat rahasia dan hanya dapat dilihat oleh Tim HRD / Admin.
        </div>

        <button className="btn btn-primary" onClick={onBackHome}>
          Kembali ke Halaman Utama
        </button>
      </div>
    </div>
  );
}
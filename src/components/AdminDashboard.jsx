import React, { useState } from "react";
import {
  QUESTIONS,
  ANSWER_OPTIONS,
  SCORE_PARAMETERS,
  PILLAR_LIST,
  ASPECT_LIST,
} from "../data/testData";
import { formatTime } from "../utils/scoring";

export default function AdminDashboard({ submissions, onClearAll }) {
  const [activeTab, setActiveTab] = useState("results");
  const [selectedRecord, setSelectedRecord] = useState(null);

  const totalParticipants = submissions.length;
  const averageScore =
    totalParticipants > 0
      ? (
          submissions.reduce((acc, item) => acc + item.evaluation.totalScore, 0) /
          totalParticipants
        ).toFixed(1)
      : 0;

  const optimalCount = submissions.filter(
    (s) => s.evaluation.totalScore >= 46
  ).length;

  const getAnswerLabel = (question, rawScore) => {
    if (typeof rawScore !== "number") return "Tidak Dijawab (0 poin)";
    const found = ANSWER_OPTIONS.find((o) => o.score === rawScore);
    const effective = question.reverseScore ? 3 - rawScore : rawScore;
    return found
      ? `${found.label} → Nilai: ${effective}/3`
      : `Nilai: ${effective}/3`;
  };

  const getAspectStatusClass = (pct) => {
    if (pct >= 75) return "badge-normal";
    if (pct >= 50) return "badge-mild";
    if (pct >= 25) return "badge-moderate";
    return "badge-severe";
  };

  const handleExportCSV = () => {
    if (submissions.length === 0) return;

    const headers = [
      "Nama Lengkap",
      "Usia",
      "Jenis Kelamin",
      "Divisi/Posisi",
      "WhatsApp",
      "Waktu Submit",
      "Durasi",
      "Skor Total (Max 60)",
      "Kategori Hasil",
      ...PILLAR_LIST.map((p) => `Pilar: ${p} (%)`),
      ...ASPECT_LIST.map((a) => `Aspek: ${a} (%)`),
    ];

    const rows = submissions.map((s) => [
      `"${s.biodata.fullName}"`,
      s.biodata.age,
      s.biodata.gender,
      `"${s.biodata.division}"`,
      `"${s.biodata.whatsapp}"`,
      `"${s.submittedAt}"`,
      formatTime(s.durationUsed),
      s.evaluation.totalScore,
      `"${s.evaluation.category}"`,
      ...PILLAR_LIST.map((p) => s.evaluation.pillars?.[p]?.percentage ?? 0),
      ...ASPECT_LIST.map((a) => s.evaluation.aspects?.[a]?.percentage ?? 0),
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Hasil_Asesmen_WHO_Gapai_Mentorship.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="container page-section">
      <div className="admin-header-bar">
        <div>
          <span className="step-badge">Panel Admin HRD</span>
          <h2>Hasil &amp; Parameter Mental Health Test</h2>
          <p className="muted-text">
            Standar WHO-5 &amp; 14 Indikator Psikologis • PT Gapai Cita Rahardjo
          </p>
        </div>

        <div className="admin-top-actions">
          <button
            className="btn btn-secondary"
            onClick={handleExportCSV}
            disabled={submissions.length === 0}
          >
            Export CSV Lengkap
          </button>
          {submissions.length > 0 && (
            <button
              className="btn btn-outline-danger"
              onClick={() => {
                if (window.confirm("Hapus semua data riwayat tes simulasi?")) {
                  onClearAll();
                  setSelectedRecord(null);
                }
              }}
            >
              Reset Data
            </button>
          )}
        </div>
      </div>

      <div className="stats-grid">
        <div className="card stat-card">
          <span className="stat-label">Total Peserta Tes</span>
          <strong className="stat-value">{totalParticipants} Orang</strong>
        </div>
        <div className="card stat-card">
          <span className="stat-label">Rata-rata Skor Kesiapan</span>
          <strong className="stat-value">{averageScore} / 60</strong>
        </div>
        <div className="card stat-card">
          <span className="stat-label">Sangat Optimal / Siap Live</span>
          <strong className="stat-value">{optimalCount} Peserta</strong>
        </div>
      </div>

      <div className="tab-bar">
        <button
          className={`tab-btn ${activeTab === "results" ? "tab-active" : ""}`}
          onClick={() => setActiveTab("results")}
        >
          Daftar Hasil Peserta ({totalParticipants})
        </button>
        <button
          className={`tab-btn ${activeTab === "parameters" ? "tab-active" : ""}`}
          onClick={() => setActiveTab("parameters")}
        >
          Standar WHO, 3 Pilar &amp; 14 Parameter
        </button>
      </div>

      {activeTab === "results" && (
        <div className="card table-card">
          {submissions.length === 0 ? (
            <div className="empty-state">
              <p>Belum ada data peserta yang menyelesaikan tes.</p>
              <small>
                Lakukan simulasi pengisian tes pada halaman Beranda untuk melihat
                pemetaan 3 Pilar &amp; 14 Sub-Aspek di sini.
              </small>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Biodata Peserta</th>
                    <th>Divisi / Posisi</th>
                    <th>Durasi</th>
                    <th>Skor Total</th>
                    <th>Parameter Hasil</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions.map((item, idx) => (
                    <tr key={item.id}>
                      <td>{idx + 1}</td>
                      <td>
                        <strong>{item.biodata.fullName}</strong>
                        <div className="table-sub">
                          {item.biodata.gender}, {item.biodata.age} th •{" "}
                          {item.biodata.whatsapp}
                        </div>
                        <div className="table-sub">{item.submittedAt}</div>
                      </td>
                      <td>{item.biodata.division}</td>
                      <td>{formatTime(item.durationUsed)}</td>
                      <td>
                        <strong className="score-highlight">
                          {item.evaluation.totalScore}
                        </strong>{" "}
                        / {item.evaluation.maxScore}
                      </td>
                      <td>
                        <span className={`badge ${item.evaluation.badgeClass}`}>
                          {item.evaluation.category}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => setSelectedRecord(item)}
                        >
                          Detail 14 Aspek &amp; Jawaban
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === "parameters" && (
        <div className="parameters-section">
          <div className="card">
            <h3>Parameter Klasifikasi Skor Kesiapan &amp; Kesehatan Mental (0 – 60)</h3>
            <p className="muted-text" style={{ marginBottom: "1rem" }}>
              Skor dihitung dari 20 butir terstandar (bobot 0–3 per soal dengan
              penyesuaian <em>reverse-scoring</em> pada indikator negatif). Semakin tinggi
              skor, semakin optimal kondisi emosi, kepribadian, dan kognitif peserta.
            </p>
            <div className="param-grid">
              {SCORE_PARAMETERS.map((p) => (
                <div key={p.level} className="param-box">
                  <div className="param-box-head">
                    <span className={`badge ${p.badgeClass}`}>{p.level}</span>
                    <strong>Skor: {p.range}</strong>
                  </div>
                  <p>{p.description}</p>
                  <div className="param-rec">
                    <strong>Rekomendasi HRD:</strong> {p.recommendation}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ marginTop: "1.5rem" }}>
            <h3>Struktur 3 Pilar &amp; 14 Sub-Aspek (Standar WHO &amp; Psikometri)</h3>
            <ul className="ref-list">
              <li>
                <strong>1. Pilar Kondisi Emosi &amp; Psikologis (Soal 1–8):</strong>{" "}
                Mengukur <em>Agresivitas</em> (Buss-Perry), <em>Stabilitas Emosi</em>{" "}
                (IPIP Big Five &amp; DASS-21), <em>Stress Management</em> (DASS-21 &amp; WHO-5),{" "}
                <em>Impulsif</em> (Barratt BIS-11), <em>Adaptif</em>, dan{" "}
                <em>Motivasi</em> (WHO-5 Well-Being Index).
              </li>
              <li>
                <strong>2. Pilar Sikap &amp; Kepribadian (Soal 9–14):</strong>{" "}
                Mengukur <em>Self-Esteem</em> (Rosenberg Self-Esteem Scale),{" "}
                <em>Integritas</em> (HEXACO Honesty-Humility), <em>Responsibility</em>, dan{" "}
                <em>Kedisiplinan</em> (IPIP Conscientiousness).
              </li>
              <li>
                <strong>3. Pilar Mental &amp; Kognitif (Soal 15–20):</strong>{" "}
                Mengukur <em>Konsentrasi</em> (Cognitive Failures Questionnaire),{" "}
                <em>Ketelitian</em> (IPIP Orderliness), <em>Daya Tahan</em> (Duckworth Grit
                &amp; CD-RISC), serta <em>Critical Thinking</em> (Watson-Glaser).
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* MODAL DETAIL EVALUASI 3 PILAR, 14 ASPEK & 20 JAWABAN */}
      {selectedRecord && (
        <div className="modal-backdrop" onClick={() => setSelectedRecord(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3>Profil Asesmen: {selectedRecord.biodata.fullName}</h3>
                <span className="muted-text">
                  {selectedRecord.biodata.division} • Usia {selectedRecord.biodata.age} th
                  • WA: {selectedRecord.biodata.whatsapp}
                </span>
              </div>
              <button
                className="btn btn-ghost"
                onClick={() => setSelectedRecord(null)}
              >
                ✕ Tutup
              </button>
            </div>

            <div className="modal-body">
              <div className="eval-summary-box">
                <div className="eval-score-row">
                  <div>
                    <span className="muted-text">Total Skor Keseluruhan</span>
                    <h4>
                      {selectedRecord.evaluation.totalScore} /{" "}
                      {selectedRecord.evaluation.maxScore} Poin (
                      {selectedRecord.evaluation.percentage}%)
                    </h4>
                  </div>
                  <span
                    className={`badge ${selectedRecord.evaluation.badgeClass}`}
                  >
                    {selectedRecord.evaluation.category}
                  </span>
                </div>
                <p>{selectedRecord.evaluation.description}</p>
                <div className="param-rec">
                  <strong>Rekomendasi HRD:</strong>{" "}
                  {selectedRecord.evaluation.recommendation}
                </div>
              </div>

              {/* RINGKASAN 3 PILAR UTAMA */}
              <h4>Skor 3 Pilar Utama</h4>
              <div className="pillar-grid">
                {PILLAR_LIST.map((pillarName) => {
                  const pData = selectedRecord.evaluation.pillars?.[pillarName] || {
                    score: 0,
                    max: 0,
                    percentage: 0,
                  };
                  return (
                    <div key={pillarName} className="dim-item">
                      <strong>{pillarName}</strong>
                      <div className="dim-score">
                        {pData.score} / {pData.max} ({pData.percentage}%)
                      </div>
                      <div className="mini-bar-track">
                        <div
                          className="mini-bar-fill"
                          style={{ width: `${pData.percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* BREAKDOWN 14 SUB-ASPEK */}
              <h4 style={{ marginTop: "1.5rem" }}>
                Pemetaan 14 Indikator Psikologis, Kepribadian &amp; Kognitif
              </h4>
              <div className="aspect-grid">
                {ASPECT_LIST.map((aspectName) => {
                  const aData = selectedRecord.evaluation.aspects?.[aspectName] || {
                    score: 0,
                    max: 3,
                    percentage: 0,
                    ref: "",
                  };
                  return (
                    <div key={aspectName} className="aspect-item">
                      <div className="aspect-head">
                        <strong>{aspectName}</strong>
                        <span
                          className={`badge ${getAspectStatusClass(
                            aData.percentage
                          )}`}
                        >
                          {aData.percentage}%
                        </span>
                      </div>
                      <div className="mini-bar-track">
                        <div
                          className="mini-bar-fill"
                          style={{ width: `${aData.percentage}%` }}
                        />
                      </div>
                      <small className="muted-text">
                        Skor {aData.score}/{aData.max} • {aData.ref}
                      </small>
                    </div>
                  );
                })}
              </div>

              {/* RINCIAN 20 JAWABAN */}
              <h4 style={{ marginTop: "1.5rem" }}>Rincian Jawaban (20 Soal)</h4>
              <div className="answer-detail-list">
                {QUESTIONS.map((q, index) => {
                  const ansScore = selectedRecord.answers[q.id];
                  return (
                    <div key={q.id} className="answer-detail-item">
                      <div className="ans-q">
                        <strong>
                          {index + 1}. [{q.aspect} • {q.reference}]
                        </strong>{" "}
                        {q.question}
                      </div>
                      <div className="ans-val">
                        Jawaban:{" "}
                        <strong>{getAnswerLabel(q, ansScore)}</strong>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
import React, { useState, useEffect, useRef } from "react";
import {
  QUESTIONS,
  ANSWER_OPTIONS,
  TEST_DURATION_SECONDS,
} from "../data/testData";
import { formatTime } from "../utils/scoring";

export default function QuizPage({ biodata, onFinishTest }) {
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(TEST_DURATION_SECONDS);
  const [showMissingAlert, setShowMissingAlert] = useState(false);

  const answersRef = useRef(answers);
  const submittedRef = useRef(false);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  // Countdown Timer 5 Menit (auto-submit jika waktu habis)
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (!submittedRef.current) {
            submittedRef.current = true;
            onFinishTest(answersRef.current, TEST_DURATION_SECONDS, true);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onFinishTest]);

  // Daftar soal yang belum dijawab
  const unansweredQuestions = QUESTIONS.filter(
    (q) => typeof answers[q.id] !== "number"
  );
  const answeredCount = QUESTIONS.length - unansweredQuestions.length;
  const totalQuestions = QUESTIONS.length;
  const progressPercent = Math.round((answeredCount / totalQuestions) * 100);
  const isTimeCritical = timeLeft <= 60;

  const handleSelectOption = (questionId, score) => {
    setAnswers((prev) => {
      const updated = { ...prev, [questionId]: score };
      const remaining = QUESTIONS.filter(
        (q) => typeof updated[q.id] !== "number"
      );
      if (remaining.length === 0) {
        setShowMissingAlert(false);
      }
      return updated;
    });
  };

  const handleManualSubmit = () => {
    if (unansweredQuestions.length > 0) {
      setShowMissingAlert(true);

      // Scroll otomatis ke soal pertama yang belum dijawab
      const firstMissing = unansweredQuestions[0];
      const targetEl = document.getElementById(`question-card-${firstMissing.id}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    if (!submittedRef.current) {
      submittedRef.current = true;
      const durationUsed = TEST_DURATION_SECONDS - timeLeft;
      onFinishTest(answers, durationUsed, false);
    }
  };

  const missingNumbersText = unansweredQuestions
    .map((q) => `No. ${q.id}`)
    .join(", ");

  return (
    <div className="container page-section">
      {/* Sticky Timer & Progress Bar */}
      <div className="quiz-sticky-bar">
        <div className="quiz-participant-info">
          <span className="participant-name">{biodata.fullName}</span>
          <span className="participant-div">{biodata.division}</span>
        </div>

        <div className="quiz-progress-box">
          <div className="progress-label">
            <span>Progres Pengerjaan</span>
            <strong>
              {answeredCount} / {totalQuestions} Soal ({progressPercent}%)
            </strong>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className={`timer-box ${isTimeCritical ? "timer-critical" : ""}`}>
          <span className="timer-label">Sisa Waktu</span>
          <span className="timer-value">{formatTime(timeLeft)}</span>
        </div>
      </div>

      {/* Daftar 20 Soal */}
      <div className="questions-wrapper">
        {QUESTIONS.map((item, idx) => {
          const selectedScore = answers[item.id];
          const isAnswered = typeof selectedScore === "number";
          const isMissingHighlighted = showMissingAlert && !isAnswered;

          return (
            <div
              id={`question-card-${item.id}`}
              key={item.id}
              className={`card question-card ${
                isAnswered ? "question-answered" : ""
              } ${isMissingHighlighted ? "question-unanswered" : ""}`}
            >
              <div className="question-top">
                <div className="question-num-group">
                  <span className="question-number">Soal {idx + 1}</span>
                  {isMissingHighlighted && (
                    <span className="badge-unanswered">Belum Dijawab</span>
                  )}
                </div>
                <span className="question-tag">
                  {item.aspect || item.dimension}
                </span>
              </div>

              <p className="question-text">{item.question}</p>

              <div className="options-grid">
                {ANSWER_OPTIONS.map((opt) => {
                  const isSelected = selectedScore === opt.score;
                  return (
                    <button
                      type="button"
                      key={opt.score}
                      className={`option-btn ${
                        isSelected ? "option-selected" : ""
                      }`}
                      onClick={() => handleSelectOption(item.id, opt.score)}
                    >
                      <span className="option-radio">
                        {isSelected ? "●" : "○"}
                      </span>
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Peringatan & Tombol Submit Akhir */}
      <div className="quiz-footer-submit">
        {showMissingAlert && unansweredQuestions.length > 0 && (
          <div className="submit-warning-box" role="alert">
            <strong>
              Masih ada {unansweredQuestions.length} soal yang belum dijawab!
            </strong>
            <p>
              Silakan lengkapi jawaban pada soal: <strong>{missingNumbersText}</strong> sebelum mengirim tes.
            </p>
          </div>
        )}

        <button
          type="button"
          className="btn btn-primary btn-lg"
          onClick={handleManualSubmit}
        >
          Kirim Jawaban Tes ({answeredCount}/{totalQuestions})
        </button>
      </div>
    </div>
  );
}
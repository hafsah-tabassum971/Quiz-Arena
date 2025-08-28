import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styled, { keyframes } from "styled-components";
import Confetti from "react-confetti";
import { getAuth } from "firebase/auth";
import {
  collection,
  doc,
  setDoc,
  updateDoc,
  increment,
} from "firebase/firestore";
import { db } from "../firebase"; // your existing firebase config

// Animated background
const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(30px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); color: #dd511a; }
  50% { transform: scale(1.2); color: #dc4204; }
`;

/* --- Styled components --- */
const QuizContainer = styled.div`
  text-align: center;
  padding: 3rem 2rem;
  min-height: 100vh;
  background: linear-gradient(135deg, #ffecd2, #ffe5d3);
  background-size: 400% 400%;
  animation: ${gradientShift} 10s ease infinite;
  font-family: "Poppins", sans-serif;
  position: relative;
  @media (max-width: 768px) {
    padding: 2rem 1rem;
  }
`;

const QuestionCard = styled.div`
  background: #fff;
  padding: 2rem;
  border-radius: 25px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
  max-width: 650px;
  margin: 2rem auto;
  text-align: left;
  animation: ${fadeIn} 0.6s ease;
  @media (max-width: 768px) {
    padding: 1.5rem;
    border-radius: 20px;
    max-width: 95%;
  }

  @media (max-width: 480px) {
    padding: 1rem;
    border-radius: 15px;
  }
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 14px;
  background: #eee;
  border-radius: 10px;
  margin: 1rem 0;
  overflow: hidden;
`;
const ProgressFill = styled.div`
  height: 100%;
  width: ${(props) => props.percent}%;
  background: linear-gradient(90deg, #ff9966, #ff5e62, #d47955);
  background-size: 200% 200%;
  animation: ${gradientShift} 3s linear infinite;
  transition: width 0.5s ease;
  border-radius: 10px;
`;

const OptionButton = styled.button`
  display: block;
  width: 100%;
  padding: 14px 18px;
  margin: 12px 0;
  border-radius: 15px;
  border: none;
  cursor: pointer;
  font-size: 1.1rem;
  font-weight: 500;
  background-color: ${(props) =>
    props.correct
      ? "#4caf50"
      : props.wrong
      ? "#db3e00"
      : props.selected
      ? "#dd511a"
      : "#f7f7f7"};
  color: ${(props) =>
    props.correct || props.wrong || props.selected ? "#fff" : "#333"};
  transition: all 0.25s ease;
  &:hover {
    transform: scale(1.07);
  }
  &:active {
    transform: scale(0.95);
  }
  @media (max-width: 768px) {
    font-size: 1rem;
    padding: 12px 14px;
  }

  @media (max-width: 480px) {
    font-size: 0.95rem;
    padding: 10px 12px;
  }
`;

const BackText = styled.p`
  margin-top: 2rem;
  font-size: 1.05rem;
  font-weight: 600;
  color: #dd511a;
  cursor: pointer;
  text-decoration: underline;
  width: fit-content;
  margin-left: auto;
  margin-right: auto;
  transition: color 0.2s ease;
  &:hover {
    color: #dc4204;
  }
`;

const TimerWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 1.5rem 0;
`;

const Timer = styled.div`
  padding: 0.6rem 1.5rem;
  border-radius: 50px;
  font-size: 1.3rem;
  font-weight: 700;
  background: ${(props) =>
    props.danger ? "linear-gradient(135deg, #ff5e62, #db3e00)" : "#fff3e6"};
  color: ${(props) => (props.danger ? "#fff" : "#d47955")};
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
  display: flex;
  align-items: center;
  gap: 8px;
  animation: ${(props) => (props.danger ? pulse : "none")} 1s infinite;
  transition: all 0.3s ease;
  @media (max-width: 768px) {
    font-size: 1.1rem;
    padding: 0.5rem 1rem;
  }

  @media (max-width: 480px) {
    font-size: 1rem;
    padding: 0.4rem 0.8rem;
  }
`;

/* Results area */
const ResultContainer = styled.div`
  text-align: center;
  animation: ${fadeIn} 0.6s ease;
`;
const ScoreCard = styled.div`
  background: #fff;
  padding: 2rem;
  border-radius: 20px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  max-width: 850px;
  margin: 1.5rem auto;
  @media (max-width: 768px) {
    padding: 1.5rem;
    max-width: 95%;
  }

  @media (max-width: 480px) {
    padding: 1rem;
  }
`;

/* Improved AnswerCard + internal layout so badge sits on the right */
const AnswerList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1rem;
  max-width: 900px;
  margin-inline: auto;
`;

const AnswerCard = styled.div`
  background: ${(props) => (props.correct ? "#ffffff" : "#fffaf9")};
  border-left: 6px solid ${(props) => (props.correct ? "#4caf50" : "#db3e00")};
  padding: 1rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  @media (max-width: 768px) {
    padding: 0.8rem;
  }

  @media (max-width: 480px) {
    padding: 0.6rem;
  }
`;

/* Row that contains the question (left) and the badge (right) */
const QuestionRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 0.6rem;
`;

/* Title (will take available space and wrap properly) */
const QuestionTitle = styled.h4`
  margin: 0;
  font-size: 1.05rem;
  line-height: 1.35;
  color: #222;
  flex: 1;
  word-break: break-word;
  @media (max-width: 768px) {
    font-size: 1rem;
  }

  @media (max-width: 480px) {
    font-size: 0.95rem;
  }
`;

/* Small status pill on the right */
const StatusBadge = styled.span`
  padding: 0.28rem 0.8rem;
  border-radius: 20px;
  background: ${(props) => (props.correct ? "#e8f5e9" : "#fdecea")};
  color: ${(props) => (props.correct ? "#2e7d32" : "#c62828")};
  font-size: 0.85rem;
  font-weight: 700;
  white-space: nowrap;
  @media (max-width: 480px) {
    font-size: 0.75rem;
    padding: 0.2rem 0.6rem;
  }
`;

/* details lines */
const AnswerMeta = styled.div`
  display: flex;
  flex-direction: column; /* 👈 stack vertically */
  gap: 0.3rem;
  margin-top: 0.4rem;
  text-align: left;
`;

const AnswerLine = styled.p`
  margin: 0;
  font-size: 0.98rem;
  color: #333;
`;

/* --- Component --- */
const SoloQuizPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { topic, questions: topicQuestions } = location.state || {};
  if (!topic || !topicQuestions) return <p>No topic selected!</p>;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [timeUp, setTimeUp] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(topicQuestions.length * 30);
  const [isOptionDisabled, setIsOptionDisabled] = useState(false);

  // --- Save result function reused for both timeout & final question ---
  const saveResult = async () => {
    const auth = getAuth();
    const user = auth.currentUser;
    if (!user) return;

    try {
      await setDoc(doc(collection(db, "soloQuizzes")), {
        userId: user.uid,
        topic: topic,
        score: score,
        totalQuestions: topicQuestions.length,
        timestamp: new Date(),
      });

      const lbRef = doc(db, "leaderboard", user.uid);
      await updateDoc(lbRef, {
        totalPoints: increment(score),
        soloQuizzes: increment(1),
      }).catch(async (err) => {
        if (err.code === "not-found") {
          await setDoc(lbRef, {
            totalPoints: score,
            soloQuizzes: 1,
            achievements: 0,
          });
        }
      });
    } catch (err) {
      console.error("Error saving solo quiz result:", err);
    }
  };

  useEffect(() => {
    if (showResult) return;

    if (timeLeft <= 0) {
      setTimeUp(true);
      setTimeout(() => {
        setTimeUp(false);
        setShowResult(true);
        saveResult();
      }, 1000);
      return;
    }

    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, showResult]);

  const handleOptionClick = (option) => {
    if (isOptionDisabled) return;
    setIsOptionDisabled(true);
    setSelectedOption(option);

    // Update score if correct
    if (option === topicQuestions[currentIndex].answer) {
      setScore((s) => s + 1);
    }

    // Store answer for review
    setAnswers((prev) => [
      ...prev,
      {
        question: topicQuestions[currentIndex].question,
        selected: option,
        correct: topicQuestions[currentIndex].answer,
      },
    ]);

    if (currentIndex + 1 < topicQuestions.length) {
      setTimeout(() => {
        setCurrentIndex((i) => i + 1);
        setSelectedOption("");
        setIsOptionDisabled(false);
      }, 1000);
    } else {
      setTimeout(() => {
        setShowResult(true);
        saveResult();
      }, 1000);
    }
  };

  const progressPercent = ((currentIndex + 1) / topicQuestions.length) * 100;
  const formatTime = (secs) => {
    const min = Math.floor(secs / 60);
    const sec = secs % 60;
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  };

  return (
    <QuizContainer>
      {showResult && <Confetti />}
      {!showResult ? (
        timeUp ? (
          <h2 style={{ fontSize: "2rem", color: "#dc4204", marginTop: "3rem" }}>
            ⏰ Time's Up!
          </h2>
        ) : topicQuestions.length > 0 ? (
          <QuestionCard>
            <h2>🎯 {topic} Quiz</h2>
            <p>
              Question {currentIndex + 1} / {topicQuestions.length}
            </p>
            <ProgressBar>
              <ProgressFill percent={progressPercent} />
            </ProgressBar>
            <TimerWrapper>
              <Timer danger={timeLeft < 10}>
                <span
                  style={{
                    fontWeight: 700,
                    color: timeLeft < 10 ? "white" : "#d47955",
                    fontSize: timeLeft < 10 ? "1.25rem" : "1.1rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  {timeLeft < 10 ? "⏰ Almost Out!" : "⏳ Time Left:"}{" "}
                  {formatTime(timeLeft)}
                </span>
              </Timer>
            </TimerWrapper>

            <h3>{topicQuestions[currentIndex].question}</h3>
            {topicQuestions[currentIndex].options.map((option, idx) => (
              <OptionButton
                key={idx}
                onClick={() => handleOptionClick(option)}
                selected={selectedOption === option}
                correct={
                  selectedOption === option &&
                  option === topicQuestions[currentIndex].answer
                }
                wrong={
                  selectedOption === option &&
                  option !== topicQuestions[currentIndex].answer
                }
                disabled={isOptionDisabled}
              >
                {option}
              </OptionButton>
            ))}
          </QuestionCard>
        ) : (
          <p>No questions available for this topic.</p>
        )
      ) : (
        <ResultContainer>
          <h2
            style={{
              marginTop: "1rem",
              marginBottom: "1rem",
              textAlign: "center",
            }}
          >
            📋 Review Answers
          </h2>

          <ScoreCard>
            <h3>
              Your Score:{" "}
              <span style={{ color: "#dd511a", fontSize: "1.5rem" }}>
                {score}
              </span>{" "}
              / {topicQuestions.length}
            </h3>
            <div
              style={{
                marginTop: "0.6rem",
                fontSize: "0.95rem",
                color: "#666",
              }}
            >
              {score === topicQuestions.length
                ? "🥇 Perfect!"
                : score > topicQuestions.length / 2
                ? "🥈 Great Job!"
                : "🥉 Keep Practicing!"}
            </div>
          </ScoreCard>

          <AnswerList>
            {answers.map((ans, idx) => {
              const isCorrect = ans.selected === ans.correct;
              return (
                <AnswerCard key={idx} correct={isCorrect}>
                  <QuestionRow>
                    <QuestionTitle style={{ textAlign: "left" }}>
                      Q{idx + 1}. {ans.question}
                    </QuestionTitle>
                    <StatusBadge correct={isCorrect}>
                      {isCorrect ? "✅ Correct" : "❌ Incorrect"}
                    </StatusBadge>
                  </QuestionRow>

                  <AnswerMeta>
                    <AnswerLine>
                      <strong>Correct Answer:</strong>{" "}
                      <span style={{ color: "#2e7d32", marginLeft: 6 }}>
                        {ans.correct}
                      </span>
                    </AnswerLine>

                    <AnswerLine style={{ marginTop: "0.4rem" }}>
                      <strong>Your Answer:</strong>{" "}
                      <span
                        style={{
                          color: isCorrect ? "#2e7d32" : "#c62828",
                          marginLeft: 6,
                          fontWeight: 700,
                        }}
                      >
                        {ans.selected}
                      </span>
                    </AnswerLine>
                  </AnswerMeta>
                </AnswerCard>
              );
            })}
          </AnswerList>

          <BackText onClick={() => navigate("/topicselection")}>
            🔙 Back to Topics
          </BackText>
        </ResultContainer>
      )}
    </QuizContainer>
  );
};

export default SoloQuizPage;

import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styled, { keyframes } from "styled-components";
import Confetti from "react-confetti";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  doc,
  setDoc,
  updateDoc,
  onSnapshot,
  getDoc,
  increment,
} from "firebase/firestore";
import { auth } from "../firebase"; // or wherever your firebase.js is

/* --- Animations --- */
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

/* --- Styled Components --- */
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
    props.$correct
      ? "#4caf50"
      : props.$wrong
      ? "#db3e00"
      : props.selected
      ? "#dd511a"
      : "#f7f7f7"};
  color: ${(props) =>
    props.$correct || props.$wrong || props.selected ? "#fff" : "#333"};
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
    props.$danger ? "linear-gradient(135deg, #ff5e62, #db3e00)" : "#fff3e6"};
  color: ${(props) => (props.$danger ? "#fff" : "#d47955")};
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
  display: flex;
  align-items: center;
  gap: 8px;
  animation: ${(props) => (props.$danger ? pulse : "none")} 1s infinite;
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
const AnswerList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1rem;
  max-width: 900px;
  margin-inline: auto;
`;
const AnswerCard = styled.div`
  background: ${(props) => (props.$correct ? "#ffffff" : "#fffaf9")};
  border-left: 6px solid ${(props) => (props.$correct ? "#4caf50" : "#db3e00")};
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
const QuestionRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 0.6rem;
`;
const QuestionTitle = styled.h4`
  margin: 0;
  font-size: 1.05rem;
  line-height: 1.35;
  color: #222;
  flex: 1;
  word-break: break-word;
  text-align: left;
  @media (max-width: 768px) {
    font-size: 1rem;
  }

  @media (max-width: 480px) {
    font-size: 0.95rem;
  }
`;
const StatusBadge = styled.span`
  padding: 0.28rem 0.8rem;
  border-radius: 20px;
  background: ${(props) => (props.$correct ? "#e8f5e9" : "#fdecea")};
  color: ${(props) => (props.$correct ? "#2e7d32" : "#c62828")};
  font-size: 0.85rem;
  font-weight: 700;
  white-space: nowrap;
  @media (max-width: 480px) {
    font-size: 0.75rem;
    padding: 0.2rem 0.6rem;
  }
`;
const AnswerMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  margin-top: 0.4rem;
  text-align: left;
`;
const AnswerLine = styled.p`
  margin: 0;
  font-size: 0.98rem;
  color: #333;
`;

// 🔹 Session Ended Message
const SessionEndedBox = styled.div`
  background: #ffe5e0;
  border: 2px solid #ff5e62;
  color: #b71c1c;
  padding: 2rem;
  margin: 2rem auto;
  max-width: 500px;
  text-align: center;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
`;

const EndIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

const EndTitle = styled.h2`
  margin: 0 0 0.5rem 0;
  font-size: 1.8rem;
`;

const EndMessage = styled.p`
  margin: 0;
  font-size: 1rem;
  color: #444;
`;

/* --- Component --- */
const Battle = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    topic,
    questions: topicQuestions,
    pin,
    userId,
    players,
  } = location.state || {};

  if (!topic || !topicQuestions || !pin || !userId || !players)
    return <p>Invalid session!</p>;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  // const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(topicQuestions.length * 30);
  const [timeUp, setTimeUp] = useState(false);

  const [isOptionDisabled, setIsOptionDisabled] = useState(false);

  // const [opponentScore, setOpponentScore] = useState(null);
  const [bothFinished, setBothFinished] = useState(false);
  const [sessionData, setSessionData] = useState(null);

  // ✅ Always derive scores from Firestore sessionData
  const myScore = sessionData?.scores?.[auth.currentUser?.uid] ?? 0;
  const oppId = players.find((p) => p !== auth.currentUser?.uid);
  const oppScore = sessionData?.scores?.[oppId] ?? 0;

  const currentUser = auth.currentUser;
  const currentUserName = currentUser?.displayName || "Anonymous";

  const currentQ = topicQuestions[currentIndex];

  /* --- Initialize Session --- */
  useEffect(() => {
    const init = async () => {
      const sessionRef = doc(db, "sessions", pin);
      const snap = await getDoc(sessionRef);

      if (!snap.exists()) {
        let initialData = { scores: {}, finished: {} };
        players.forEach((p) => {
          initialData.scores[p] = 0;
          initialData.finished[p] = false;
        });
        await setDoc(sessionRef, initialData);
      }
    };
    init();
  }, [pin, players]);

  /* --- In Battle.js --- */
  useEffect(() => {
    const sessionRef = doc(db, "sessions", pin);

    const handleUnload = async () => {
      try {
        await updateDoc(sessionRef, { invalidated: true });
      } catch (err) {
        console.error("Error invalidating session:", err);
      }
    };

    // Handle tab close / refresh
    window.addEventListener("beforeunload", handleUnload);

    // Handle back button navigation
    window.addEventListener("popstate", handleUnload);

    return () => {
      window.removeEventListener("beforeunload", handleUnload);
      window.removeEventListener("popstate", handleUnload);
    };
  }, [pin]);

  /* --- Firestore real-time listener --- */
  useEffect(() => {
    const sessionRef = doc(db, "sessions", pin);

    const unsub = onSnapshot(sessionRef, (snap) => {
      if (!snap.exists()) return;

      const data = snap.data();

      // Keep invalidate logic
      if (data.invalidated) {
        setSessionData({ ...data, invalidated: true });
      } else {
        // Make sure scores and finished flags exist for all players
        const updatedData = {
          ...data,
          scores: {
            ...players.reduce(
              (acc, p) => ({ ...acc, [p]: data.scores?.[p] ?? 0 }),
              {}
            ),
            ...data.scores,
          },
          finished: {
            ...players.reduce(
              (acc, p) => ({ ...acc, [p]: data.finished?.[p] ?? false }),
              {}
            ),
            ...data.finished,
          },
        };

        setSessionData(updatedData);
      }

      // Update bothFinished flag
      setBothFinished(players.every((p) => data.finished?.[p]));
    });

    return () => unsub();
  }, [pin, players]);

  const handleOptionClick = async (option) => {
    if (isOptionDisabled) return;
    setIsOptionDisabled(true);
    setSelectedOption(option);

    const correct = option === currentQ.answer;
    const newScore = correct ? myScore + 1 : myScore; // ✅ use Firestore-based myScore

    setAnswers((prev) => [
      ...prev,
      {
        question: currentQ.question,
        selected: option,
        correct: currentQ.answer,
      },
    ]);

    const sessionRef = doc(db, "sessions", pin);
    await updateDoc(sessionRef, {
      [`scores.${userId}`]: newScore, // ✅ always write fresh value
    });

    setTimeout(() => {
      if (currentIndex + 1 < topicQuestions.length) {
        setCurrentIndex((i) => i + 1);
        setSelectedOption("");
        setIsOptionDisabled(false);
      } else {
        finishQuiz(newScore); // ✅ pass Firestore-updated score
      }
    }, 1000);
  };

  const finishQuiz = async (finalScore) => {
    setShowResult(true);

    const sessionRef = doc(db, "sessions", pin);
    await updateDoc(sessionRef, {
      [`scores.${userId}`]: finalScore,
      [`finished.${userId}`]: true,
    });

    const timeTaken = topicQuestions.length * 30 - timeLeft;
    await updateLeaderboard(finalScore, timeTaken);
  };

  // 🚀 Corrected updateLeaderboard
  const updateLeaderboard = async (points, timeTaken) => {
    const user = auth.currentUser;
    if (!user) return;

    const playerRef = doc(db, "leaderboard", user.uid);

    await setDoc(
      playerRef,
      {
        name: user.displayName || "Anonymous", // ✅ uses signup name or Google name
        avatar: user.photoURL || "https://i.pravatar.cc/150?u=" + user.uid,
        totalPoints: increment(points),
        battlesPlayed: increment(1),
        lastScore: points,
        lastTime: timeTaken,
        updatedAt: new Date(),
      },
      { merge: true }
    );
  };

  const [showResult, setShowResult] = useState(false);
  const progressPercent = ((currentIndex + 1) / topicQuestions.length) * 100;
  const formatTime = (secs) =>
    `${Math.floor(secs / 60)}:${secs % 60 < 10 ? "0" : ""}${secs % 60}`;

  /* --- Timer --- */
  useEffect(() => {
    if (showResult) return;

    if (timeLeft <= 0) {
      setTimeUp(true); // 🚀 trigger "Time's Up!" message
      setTimeout(() => {
        setTimeUp(false);
        finishQuiz(score); // finish quiz automatically
      }, 1000);
      return;
    }

    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, showResult]);
  if (sessionData?.invalidated) {
    return (
      <SessionEndedBox>
        <EndIcon>❌</EndIcon>
        <EndTitle>Session Ended</EndTitle>
        <EndMessage>
          This battle is no longer available because a player left or refreshed.
        </EndMessage>
        <BackText onClick={() => navigate("/battletopic")}>
          🔙 Back to Battle Lobby
        </BackText>
      </SessionEndedBox>
    );
  }
  return (
    <QuizContainer>
      {!showResult ? (
        timeUp ? (
          <h2
            style={{
              fontSize: "2rem",
              color: "#dc4204",
              marginTop: "3rem",
              textAlign: "center",
            }}
          >
            ⏰ Time's Up!
          </h2>
        ) : (
          <QuestionCard>
            <h2>⚔️ {topic} Battle Quiz</h2>
            <p>
              Question {currentIndex + 1} / {topicQuestions.length}
            </p>
            <ProgressBar>
              <ProgressFill percent={progressPercent} />
            </ProgressBar>
            <TimerWrapper>
              <Timer $danger={timeLeft < 10}>
                <span
                  style={{
                    fontWeight: 700,
                    color: timeLeft < 10 ? "#fff" : "#d47955",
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

            <h3>{currentQ.question}</h3>
            {currentQ.options.map((opt, idx) => (
              <OptionButton
                key={idx}
                onClick={() => handleOptionClick(opt)}
                selected={selectedOption === opt}
                $correct={selectedOption === opt && opt === currentQ.answer}
                $wrong={selectedOption === opt && opt !== currentQ.answer}
                disabled={isOptionDisabled}
              >
                {opt}
              </OptionButton>
            ))}
          </QuestionCard>
        )
      ) : (
        <ResultContainer>
          {bothFinished && myScore > oppScore && (
            <Confetti recycle={false} numberOfPieces={300} />
          )}

          <h2>🏆 Battle Result</h2>
          <ScoreCard>
            <h3>
              Your Score:{" "}
              <span style={{ color: "#dd511a", fontSize: "1.5rem" }}>
                {myScore}
              </span>{" "}
              / {topicQuestions.length}
            </h3>
            <h3>
              Opponent Score:{" "}
              <span style={{ color: "#4caf50", fontSize: "1.5rem" }}>
                {oppScore}
              </span>{" "}
              / {topicQuestions.length}
            </h3>

            <div style={{ marginTop: "0.6rem", fontSize: "0.95rem" }}>
              {bothFinished
                ? myScore > oppScore
                  ? userId === auth.currentUser.uid
                    ? "🎉 You Win!"
                    : "😢 You Lose!"
                  : myScore < oppScore
                  ? userId === auth.currentUser.uid
                    ? "😢 You Lose!"
                    : "🎉 You Win!"
                  : "🤝 It's a Draw!"
                : "Waiting for opponent’s result..."}
            </div>

            <button
              style={{
                marginTop: "1.2rem",
                padding:
                  window.innerWidth <= 480
                    ? "0.6rem 1rem"
                    : window.innerWidth <= 768
                    ? "0.7rem 1.2rem"
                    : "0.8rem 1.5rem",
                background: bothFinished ? "#dd511a" : "#ccc",
                color: "#fff",
                fontSize:
                  window.innerWidth <= 480
                    ? "0.9rem"
                    : window.innerWidth <= 768
                    ? "0.95rem"
                    : "1rem",
                border: "none",
                borderRadius: "12px",
                cursor: bothFinished ? "pointer" : "not-allowed",
                width: window.innerWidth <= 768 ? "100%" : "auto",
                transition: "all 0.3s ease",
              }}
              disabled={!bothFinished || !pin} // 🚀 disable if PIN undefined
              onClick={() => {
                if (!pin) return alert("Session PIN not ready yet!");
                navigate("/chat", {
                  state: { playerName: currentUserName, sessionPin: pin },
                });
              }}
            >
              💬 Chat with Opponent
            </button>
          </ScoreCard>

          <h2 style={{ margin: "1rem 0" }}>📋 Review Answers</h2>
          <AnswerList>
            {answers.map((ans, idx) => {
              const isCorrect = ans.selected === ans.correct;
              return (
                <AnswerCard key={idx} $correct={isCorrect}>
                  <QuestionRow>
                    <QuestionTitle>
                      Q{idx + 1}. {ans.question}
                    </QuestionTitle>
                    <StatusBadge $correct={isCorrect}>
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
                    <AnswerLine>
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
          <BackText onClick={() => navigate("/battletopic")}>
            🔙 Back to Battle Lobby
          </BackText>
        </ResultContainer>
      )}
    </QuizContainer>
  );
};

export default Battle;

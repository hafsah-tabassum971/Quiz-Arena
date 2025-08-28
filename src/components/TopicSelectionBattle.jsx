import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import styled, { keyframes } from "styled-components";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { questions } from "./questions";
import { db, auth } from "../firebase";
import { doc, setDoc, getDoc, updateDoc, onSnapshot } from "firebase/firestore";
import { useNavigate, useLocation } from "react-router-dom";

// Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

// Styled Components
const TopicContainer = styled.div`
  padding: 1rem 2rem;
  background: linear-gradient(to right, #ffe5d3, #fffaf6);
  min-height: 100vh;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  @media (max-width: 768px) {
    padding: 1.5rem 1rem;
  }
`;
const BattleSection = styled.div`
  text-align: center;
  padding: 2rem;
  background: #fff;
  border-radius: 16px;
  margin: 2rem auto;
  max-width: 700px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  @media (max-width: 768px) {
    padding: 1.5rem;
    margin: 1.5rem auto;
    max-width: 95%;
  }

  @media (max-width: 480px) {
    padding: 1rem;
    margin: 1rem auto;
  }
`;
const BattleTitle = styled.h2`
  color: #dd511a;
  margin-bottom: 1rem;
`;
const Input = styled.input`
  padding: 0.6rem 1rem;
  font-size: 1rem;
  border-radius: 8px;
  border: 2px solid #dd511a;
  margin: 0.5rem;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 0.95rem;
    padding: 0.5rem 0.8rem;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
    padding: 0.4rem 0.6rem;
  }
`;
const Button = styled.button`
  padding: 0.6rem 1.5rem;
  border: none;
  border-radius: 8px;
  background: #dd511a;
  color: white;
  font-size: 1rem;
  margin: 0.5rem;
  cursor: pointer;
  transition: background 0.3s;
  &:hover {
    background: #dc4204;
  }
  @media (max-width: 768px) {
    font-size: 0.95rem;
    padding: 0.5rem 1.2rem;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
    padding: 0.4rem 1rem;
  }
`;
const CategorySection = styled.div`
  margin-bottom: 30px;
  @media (max-width: 768px) {
    font-size: 1.4rem;
  }
`;
const CategoryTitle = styled.h2`
  font-size: 2rem;
  color: #dd511a;
  margin-bottom: 20px;
  margin-top: 40px;
  text-align: center;
  @media (max-width: 768px) {
    font-size: 1.4rem;
  }
`;
const TopicCard = styled.div`
  background: linear-gradient(135deg, #ffffffcc, #f0f0f0cc);
  border-radius: 20px;
  padding: 2rem 1.5rem;
  margin: 0 12px;
  text-align: center;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.5);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: all 0.35s ease;
  &:hover {
    transform: translateY(-8px) scale(1.03) rotate(-1.5deg);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
    background: linear-gradient(135deg, #ffecd2, #fcb69f);
  }
  @media (max-width: 768px) {
    margin: 0 5px;
    padding: 1.5rem 1rem;
    min-height: 180px;
  }

  @media (max-width: 480px) {
    min-height: 150px;
    padding: 1.2rem;
  }
`;
const Icon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
  transition: all 0.4s ease;
  ${TopicCard}:hover & {
    transform: rotate(10deg) scale(1.2);
  }

  @media (max-width: 768px) {
    font-size: 2.4rem;
  }

  @media (max-width: 480px) {
    font-size: 2rem;
  }
`;
const TopicName = styled.h3`
  font-size: 1.4rem;
  font-weight: 700;
  color: #333;
  @media (max-width: 768px) {
    font-size: 1.1rem;
  }

  @media (max-width: 480px) {
    font-size: 1rem;
  }
`;
const Separator = styled.div`
  display: flex;
  align-items: center;
  margin: 2rem 0;
  gap: 1rem;
  color: #888;
  font-weight: 500;
  font-size: 0.95rem;
  justify-content: center;
`;
const Line = styled.div`
  flex-grow: 1;
  height: 1px;
  background: #ccc;
`;

// ✅ Styled components for Generate PIN section
const GenerateCard = styled(BattleSection)`
  background: linear-gradient(135deg, #fff3e6, #ffe5d3);
  border: 2px solid #dd511a;
  padding: 2.5rem;
  max-width: 650px;
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.2);
  position: relative;
  animation: ${fadeIn} 0.6s ease;
  @media (max-width: 1024px) {
    padding: 2rem;
    max-width: 95%;
  }

  @media (max-width: 768px) {
    padding: 1.8rem 1.5rem;
  }

  @media (max-width: 480px) {
    padding: 1.5rem 1rem;
  }
`;

const GradientTitle = styled(BattleTitle)`
  font-size: 2rem;
  background: #dd511a;
  background-clip: text; /* standard property for compatibility */
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1rem;
  @media (max-width: 1024px) {
    font-size: 1.8rem;
  }

  @media (max-width: 768px) {
    font-size: 1.6rem;
  }

  @media (max-width: 480px) {
    font-size: 1.4rem;
  }
`;

const GradientButton = styled(Button)`
  padding: 0.8rem 1.8rem;
  font-size: 1.1rem;
  background: #dd511a;
  color: #fff;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
  &:hover {
    background: #dc4204;
  }

  @media (max-width: 768px) {
    padding: 0.7rem 1.5rem;
    font-size: 1rem;
  }

  @media (max-width: 480px) {
    padding: 0.6rem 1.2rem;
    font-size: 0.95rem;
  }
`;

const CancelButton = styled(Button)`
  background: #888;
  padding: 0.8rem 1.8rem;
  font-size: 1.1rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
  &:hover {
    background: #666;
  }
  @media (max-width: 768px) {
    padding: 0.7rem 1.5rem;
    font-size: 1rem;
  }

  @media (max-width: 480px) {
    padding: 0.6rem 1.2rem;
    font-size: 0.95rem;
  }
`;
const PinText = styled.h2`
  letter-spacing: 6px;
  font-size: 2.5rem;
  color: #dd511a;
  margin: 1rem 0;
  @media (max-width: 1024px) {
    font-size: 2.2rem;
    letter-spacing: 5px;
  }

  @media (max-width: 768px) {
    font-size: 2rem;
    letter-spacing: 4px;
  }

  @media (max-width: 480px) {
    font-size: 1.8rem;
    letter-spacing: 3px;
  }
`;

const WaitingText = styled.p`
  color: #666;
  font-style: italic;
  margin-top: 0.5rem;
  @media (max-width: 768px) {
    font-size: 0.95rem;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
  }
`;

// Categories data
const categories = {
  Programming: [
    { name: "JavaScript", icon: "🟨" },
    { name: "React", icon: "⚛️" },
    { name: "CSS", icon: "🎨" },
    { name: "HTML", icon: "📄" },
    { name: "Python", icon: "🐍" },
    { name: "Java", icon: "☕" },
    { name: "C++", icon: "💻" },
    { name: "Node.js", icon: "🌐" },
  ],
  Sports: [
    { name: "Football", icon: "⚽" },
    { name: "Cricket", icon: "🏏" },
    { name: "Basketball", icon: "🏀" },
    { name: "Tennis", icon: "🎾" },
    { name: "Hockey", icon: "🏒" },
  ],
  Arts: [
    { name: "Painting", icon: "🖌️" },
    { name: "Music", icon: "🎵" },
    { name: "Dance", icon: "💃" },
    { name: "Theatre", icon: "🎭" },
    { name: "Photography", icon: "📸" },
  ],
  History: [
    { name: "World War II", icon: "🌍" },
    { name: "Ancient Egypt", icon: "🏺" },
    { name: "Roman Empire", icon: "🏛️" },
    { name: "Medieval Times", icon: "⚔️" },
    { name: "Cold War", icon: "🛰️" },
  ],
  Science: [
    { name: "Physics", icon: "🧲" },
    { name: "Chemistry", icon: "⚗️" },
    { name: "Biology", icon: "🧬" },
    { name: "Astronomy", icon: "🌌" },
    { name: "Geology", icon: "⛰️" },
  ],
};

const TopicSelectionBattle = () => {
  const currentUser = auth.currentUser;
  const userId = currentUser ? currentUser.uid : null;
  const [pin, setPin] = useState("");
  const [inputPin, setInputPin] = useState("");
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [showGenerateSection, setShowGenerateSection] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  // Listen for session updates to auto-redirect
  useEffect(() => {
    if (!pin) return;

    const sessionRef = doc(db, "sessions", pin);
    const unsub = onSnapshot(sessionRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        if (data.players?.length === 2 && data.status === "ready") {
          navigate("/battle", {
            state: {
              pin: data.pin,
              topic: data.topic,
              questions: data.questions,
              players: data.players,
              userId,
            },
          });
        }
      }
    });
    return () => unsub();
  }, [pin, navigate, userId]);

  const generatePin = () =>
    Math.floor(100000 + Math.random() * 900000).toString();

  const handleGeneratePin = async () => {
    if (!selectedTopic) return alert("Select a topic first");
    if (!userId) return alert("User not found");

    setIsGenerating(true);
    try {
      let newPin = "";
      for (let i = 0; i < 10; i++) {
        const candidate = generatePin();
        const snap = await getDoc(doc(db, "sessions", candidate));
        if (!snap.exists()) {
          newPin = candidate;
          break;
        }
      }
      if (!newPin) return alert("Failed to generate unique PIN");

      const topicQuestions = questions[selectedTopic] || [];
      const sessionRef = doc(db, "sessions", newPin);

      await setDoc(sessionRef, {
        pin: newPin,
        players: [userId],
        topic: selectedTopic,
        questions: topicQuestions,
        status: "waiting",
        scores: { [userId]: 0 },
        finished: { [userId]: false },
      });

      setPin(newPin);
    } catch (err) {
      console.error(err);
      alert("Error creating session");
    } finally {
      setIsGenerating(false);
    }
  };

  const joinBattle = async () => {
    if (!inputPin) return alert("Enter PIN");
    try {
      const sessionRef = doc(db, "sessions", inputPin);
      const snap = await getDoc(sessionRef);
      if (!snap.exists()) return alert("Invalid PIN");

      const data = snap.data();
      if (data.players?.length >= 2) return alert("Room full");

      await updateDoc(sessionRef, {
        players: [...(data.players || []), userId],
        status: "ready",
        [`scores.${userId}`]: 0,
        [`finished.${userId}`]: false,
      });

      setPin(inputPin);
    } catch (err) {
      console.error(err);
      alert("Error joining session");
    }
  };

  const handleTopicClick = (topicName) => {
    setSelectedTopic(topicName);
    setShowGenerateSection(true);
    setPin("");
  };
  const handleCancelGenerate = () => {
    setSelectedTopic(null);
    setShowGenerateSection(false);
    setPin("");
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 3 } },
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <TopicContainer>
      {showGenerateSection ? (
        <GenerateCard>
          {!pin ? (
            <>
              <GradientTitle>⚔️ Generate Session PIN</GradientTitle>
              <p>
                Topic selected: <strong>{selectedTopic}</strong>
              </p>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "1rem",
                  marginTop: "1.5rem",
                }}
              >
                <GradientButton
                  onClick={handleGeneratePin}
                  disabled={isGenerating}
                >
                  {isGenerating ? "Generating..." : "Generate PIN"}
                </GradientButton>
                <CancelButton onClick={handleCancelGenerate}>
                  Cancel
                </CancelButton>
              </div>
            </>
          ) : (
            <>
              <GradientTitle>🎮 Battle Ready!</GradientTitle>
              <p>Share this PIN with your friend:</p>
              <PinText>{pin}</PinText>
              <p>
                Topic: <strong>{selectedTopic}</strong>
              </p>
              <WaitingText>Waiting for another player...</WaitingText>
            </>
          )}
        </GenerateCard>
      ) : (
        <>
          <BattleSection>
            <BattleTitle>⚔️ Join a Battle</BattleTitle>
            <div>
              <Input
                type="text"
                placeholder="Enter PIN"
                value={inputPin}
                onChange={(e) => setInputPin(e.target.value)}
              />
              <Button onClick={joinBattle}>Join Battle</Button>
            </div>
          </BattleSection>

          <CategorySection>
            <Separator>
              <Line />
              Don’t have a PIN? Create a session by picking a topic!
              <Line />
            </Separator>
            {Object.keys(categories).map((category) => (
              <div key={category}>
                <CategoryTitle>{category}</CategoryTitle>
                <Slider {...settings}>
                  {categories[category].map((topic, index) => (
                    <TopicCard
                      key={index}
                      onClick={() => handleTopicClick(topic.name)}
                    >
                      <Icon>{topic.icon}</Icon>
                      <TopicName>{topic.name}</TopicName>
                    </TopicCard>
                  ))}
                </Slider>
              </div>
            ))}
          </CategorySection>
        </>
      )}
    </TopicContainer>
  );
};

export default TopicSelectionBattle;

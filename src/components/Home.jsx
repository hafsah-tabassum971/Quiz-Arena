import React from "react";
import styled, { keyframes } from "styled-components";
import { FaPlayCircle, FaCrown, FaUsers, FaKey } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";

// 🔹 Container
const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #ffecd2, #ffe5d3);
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  overflow-x: hidden; /* prevent scrollbar if 100vw causes horizontal scroll */
  z-index: 999;
`;

const HeroSection = styled.div`
  position: relative;
  width: 100%;
  padding: 70px 20px 100px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  /* max-width: 1200px; */
  margin: 0;
  z-index: 1;
  overflow: visible; /* ✅ allows InfoCard to overflow naturally */

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    padding: 40px 15px 80px;
    gap: 30px;
  }

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(to right, #ffe0d1 0%, #ffcab0 100%);
    clip-path: ellipse(150% 100% at 0% 0%);
    z-index: -1;
  }
`;

const HeroLeft = styled.div`
  flex: 1.2;
  min-width: 320px;
  z-index: 2;
  padding-left: 80px;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: 5%;
    left: 20px;
    width: 6px;
    height: 90%;
    background: linear-gradient(to bottom, #ff7a45, #ffb899);
    border-radius: 10px;
  }

  /* ✅ Correct way */
  @media (max-width: 768px) {
    text-align: left;
    padding: 40px;
    &::before {
      width: 4px; /* thinner line */
      height: 80%; /* shorter so it doesn’t overflow */
      left: 10px; /* bring closer to edge */
      top: 10%;
    }
  }
  @media (max-width: 390px) {
    min-width: 0; /* don't force extra width */
    padding: 12px 30px; /* top/bottom | left/right */
  }
`;

// 🔹 Soft glow behind HeroLeft
const HeroGlow = styled.div`
  position: absolute;
  top: -50px;
  left: 20px;
  width: 220px;
  height: 220px;
  background: radial-gradient(
    circle,
    rgba(255, 183, 150, 0.35),
    transparent 70%
  );
  border-radius: 50%;
  z-index: -1;
`;

const HeroRight = styled.div`
  flex: 1;
  min-width: 280px;
  display: flex;
  justify-content: center;
  align-items: center; /* ✅ vertically center card */
  padding: 20px; /* ✅ avoid clipping */
  z-index: 2;
  @media (max-width: 390px) {
    /* min-width: 200px; */
  }
`;

const Title = styled.h1`
  font-size: 4.2rem;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 12px;
  background: linear-gradient(90deg, #dd511a, #ff914d);
  background-clip: text; /* ✅ standard */
  -webkit-background-clip: text; /* ✅ Safari/Chrome */
  -webkit-text-fill-color: transparent;
  text-shadow: 2px 4px 10px rgba(0, 0, 0, 0.15);

  @media (max-width: 768px) {
    font-size: 2.3rem;
    line-height: 1.3;
  }
`;

// 🔹 Subtitle
const Subtitle = styled.h3`
  font-size: 1.4rem;
  color: #dd511a;
  font-weight: 600;
  margin-top: 5px;
  margin-bottom: 16px;
`;

// 🔹 Tagline
const Tagline = styled.p`
  font-size: 1.2rem;
  color: #444;
  margin: 1rem 0 1.5rem 0;
  max-width: 500px;
  line-height: 1.6;

  @media (max-width: 768px) {
    margin: 1rem auto 2rem;
  }
`;

// 🔹 Floating animation
const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
`;

const KeyIcon = styled(FaKey)`
  color: #fff;
  font-size: 2.2rem;
  background: #dd511a;
  border-radius: 50%;
  padding: 12px;
  animation: ${float} 2s infinite;
  box-shadow: 0px 6px 18px rgba(0, 0, 0, 0.2);
  /* ✅ smaller on mobile */
  @media (max-width: 768px) {
    font-size: 1.6rem;
    padding: 8px;
  }
`;

// 🔹 Login Row
const LoginRow = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;

  @media (max-width: 480px) {
    flex-direction: row;
    gap: 12px;
  }
`;

// 🔹 Login Button
const LoginButton = styled.button`
  background: #dd511a;
  color: white;
  border: none;
  padding: 14px 50px;
  font-size: 1.1rem;
  font-weight: bold;
  border-radius: 40px;
  cursor: pointer;
  transition: 0.3s;
  box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.2);

  &:hover {
    background: #dc4204;
    transform: scale(1.05);
  }
`;

// 🔹 Info Card
const InfoCard = styled.div`
  background: #fff;
  padding: 40px 45px;
  border-radius: 20px;
  color: #dd511a;
  font-size: 1.05rem;
  font-weight: 500;
  box-shadow: 0px 8px 25px rgba(0, 0, 0, 0.15);
  max-width: 340px;
  line-height: 1.6;
  text-align: center;
  transform: rotate(-3deg);
  transition: all 0.3s ease;

  &:hover {
    /* transform: rotate(0deg) scale(1.05); */
    transform: rotate(-3deg) scale(1.09);
  }
  @media (max-width: 768px) {
    max-width: 90%;
    transform: none; /* ✅ keep straight on mobile */
    padding: 30px 20px;
    &:hover {
      transform: none;
    }
  }

  strong {
    font-size: 1.2rem;
  }
`;

// 🔹 Features Grid
const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  width: 100%;
  max-width: 1000px;
  margin: 60px auto;
`;

const FeatureCard = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.1);
  transition: 0.3s;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0px 6px 25px rgba(0, 0, 0, 0.15);
  }

  h2 {
    font-size: 1.4rem;
    margin: 1rem 0;
    color: #dd511a;
  }

  p {
    color: #666;
    font-size: 0.95rem;
  }
`;

const IconWrapper = styled.div`
  font-size: 3rem;
  color: #dd511a;
`;

// 🔹 Separator (background only)
const Separator = styled.div`
  width: 100%;
  height: 100px;
  background: linear-gradient(to right, #ffdab9, #ffd1b3);
  clip-path: polygon(0 100%, 100% 0, 100% 100%, 0% 100%);
  margin-top: -40px; /* smooth overlap */
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
`;

// 🔹 Component
export default function Home() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  const handleLogin = () => navigate("/auth");

  return (
    <Container>
      {/* Hero Section */}
      <HeroSection>
        <HeroLeft>
          <HeroGlow />
          <Title>QuizArena</Title>
          <Subtitle>Your daily brain workout 💡</Subtitle>

          <Tagline>
            Test your knowledge, challenge friends in real-time, and sharpen
            your skills with fun quizzes.
            <strong style={{ display: "block", marginTop: "10px" }}>
              Challenge your mind. Compete with friends. Climb the leaderboard!
            </strong>
          </Tagline>

          <LoginRow>
            <KeyIcon />
            <LoginButton onClick={handleLogin}>Login to Start</LoginButton>
          </LoginRow>
        </HeroLeft>

        <HeroRight>
          <InfoCard>
            🎮 <strong>Every Quiz is an Adventure!</strong> <br />
            Beat tricky questions, unlock badges, and race your friends — climb
            to the top and show off your knowledge! <br />
            🏆 The leaderboard is waiting for your name!
          </InfoCard>
        </HeroRight>
      </HeroSection>

      <Separator />

      {/* Features */}
      <FeaturesGrid>
        <FeatureCard>
          <IconWrapper>
            <FaPlayCircle />
          </IconWrapper>
          <h2>Play Quizzes</h2>
          <p>Choose from a wide range of topics and test your knowledge.</p>
        </FeatureCard>

        <FeatureCard>
          <IconWrapper>
            <FaCrown />
          </IconWrapper>
          <h2>Leaderboard</h2>
          <p>Compete with players worldwide and aim for the top spot.</p>
        </FeatureCard>

        <FeatureCard>
          <IconWrapper>
            <FaUsers />
          </IconWrapper>
          <h2>Challenge Friends</h2>
          <p>Invite friends, play together, and prove who’s the quiz master.</p>
        </FeatureCard>
      </FeaturesGrid>
    </Container>
  );
}

import React, {useEffect} from "react";
import styled, { createGlobalStyle, keyframes } from "styled-components";
import { useLocation } from "react-router-dom";

import { FaBrain, FaRocket, FaUsers, FaLightbulb } from "react-icons/fa";

// ---------------- Global Styles ----------------
const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    padding: 0;
    background: linear-gradient(135deg, #fff1e0, #ffe8d8);
    font-family: 'Poppins', sans-serif;
    overflow-x: hidden;
    
  }
`;

// ---------------- Animations ----------------
const floatBlob = keyframes`
  0% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(10deg); }
  100% { transform: translateY(0) rotate(0deg); }
`;

const slideInLeft = keyframes`
  from { opacity: 0; transform: translateX(-50px) scale(0.9); }
  to { opacity: 1; transform: translateX(0) scale(1); }
`;

const slideInRight = keyframes`
  from { opacity: 0; transform: translateX(50px) scale(0.9); }
  to { opacity: 1; transform: translateX(0) scale(1); }
`;

// ---------------- Page Wrapper ----------------
const PageWrapper = styled.div`
  min-height: 100vh;
  padding: 80px 20px;
  max-width: 1100px; /* match footer max-width */
  margin: 0 auto;
  position: relative;
  overflow-x: hidden; /* prevent horizontal overflow */
  /* z-index: 1000; */
`;

// ---------------- Floating Blobs ----------------
const Blob = styled.div`
  position: absolute;
  width: ${({ size }) => size}px;
  height: ${({ size }) => size}px;
  background: ${({ color }) => color};
  border-radius: 50%;
  top: ${({ top }) => top}%;
  left: ${({ left }) => left}%;
  opacity: 0.3;
  filter: blur(80px);
  animation: ${floatBlob} ${({ speed }) => speed}s ease-in-out infinite;
`;

// ---------------- Title & Subtitle ----------------
const Title = styled.h1`
  font-size: 3rem;
  color: #dd511a;
  font-weight: 700;
  margin-bottom: 1rem;
  text-align: center;
    @media (max-width: 1024px) {
    font-size: 2.6rem;
  }

  @media (max-width: 768px) {
    font-size: 2.2rem;
  }

  @media (max-width: 480px) {
    font-size: 1.8rem;
  }

`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: #555;
  text-align: left;
  margin-bottom: 60px;
  line-height: 1.5;
    @media (max-width: 1024px) {
    font-size: 1.1rem;
  }

  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 40px;
  }

  @media (max-width: 480px) {
    font-size: 0.95rem;
    margin-bottom: 30px;
  }
`;

// ---------------- Timeline ----------------
const Timeline = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 40px;
  overflow: hidden; /* stop children from overflowing */

  &::before {
    content: "";
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    width: 4px;
    height: 100%;
    background: #dd511a33;
    border-radius: 2px;
  }
`;

const StepWrapper = styled.div`
  display: flex;
  justify-content: ${({ direction }) =>
    direction === "left" ? "flex-start" : "flex-end"};
  position: relative;
  width: 100%;

  /* Faded big number */
&::after {
  content: "${({ stepNumber }) => (stepNumber < 10 ? `0${stepNumber}` : stepNumber)}";
  position: absolute;
  top: 50%;
  transform: translateY(-50%) rotate(-10deg);
  ${({ direction }) => (direction === "left" ? "right" : "left")}: 50px;
  font-size: 7rem;
  font-weight: 900;
  color: rgba(221, 81, 26, 0.25);
  pointer-events: none;
  user-select: none;
  letter-spacing: -5px;
  text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.05);
}


  @media (max-width: 768px) {
    &::after {
      font-size: 5rem;
      left: 50%;
      transform: translateX(-50%) translateY(-50%) rotate(0deg);
    }
  }
`;

// ---------------- Step Card ----------------
const Step = styled.div`
  display: flex;
  align-items: center;
  gap: 25px;
  width: 45%;
  padding: 2rem;
  border-radius: 25px;
  background: linear-gradient(145deg, #fffaf0, #fff2e0);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  border: 2px solid #ffb34755;
  position: relative;
  z-index: 1;
  animation: ${({ direction }) =>
      direction === "left" ? slideInLeft : slideInRight}
    1s ease forwards;
  transition: all 0.4s ease;

  &:hover {
    transform: translateY(-12px) scale(1.05);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
  }

  @media (max-width: 768px) {
    width: 90%;
    flex-direction: column;
    text-align: center;
    align-items: center;
  }
`;

// ---------------- Timeline Dot ----------------
const Dot = styled.div`
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 20px;
  height: 20px;
  background: #dd511a;
  border-radius: 50%;
  top: 50%;
`;

const IconWrapper = styled.div`
  font-size: 3.5rem;
  background: linear-gradient(45deg, #ff7f50, #ffb347);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ${floatBlob} 3s ease-in-out infinite;

  @media (max-width: 768px) {
    font-size: 3rem;
  }
`;

// ---------------- Step Content ----------------
const StepContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  h2 {
    color: #dd511a;
    font-size: 1.8rem;
    margin: 0;
  }

  p {
    color: #555;
    font-size: 1.05rem;
    line-height: 1.6;
  }
`;

// ---------------- Fun Section ----------------
const FunSection = styled.div`
  margin-top: 70px;
  padding: 60px 20px;
  border-radius: 25px;
  background: linear-gradient(145deg, #fffaf0, #fff2e0);
  text-align: center;
  position: relative;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);

  &::before {
    content: "";
    position: absolute;
    top: -50px;
    left: 0;
    width: 100%;
    height: 100px;
    background: url('data:image/svg+xml;utf8,<svg width="100%" height="100" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0,100 C50,0 50,0 100,100 Z" fill="%23ffe5d3"/></svg>')
      no-repeat;
    background-size: cover;
  }

  h2 {
    color: #dd511a;
    font-size: 2rem;
    margin-bottom: 1rem;
    position: relative;
    z-index: 1;
  }

  p {
    color: #555;
    font-size: 1.1rem;
    line-height: 1.6;
    position: relative;
    z-index: 1;
  }
`;

// ---------------- Main Component ----------------
export default function About() {
        const location = useLocation();
    
    useEffect(() => {
      window.scrollTo(0, 0);
    }, [location]);
    
  const steps = [
    {
      icon: <FaBrain />,
      title: "Sharpen Your Mind",
      desc: "Each quiz challenges your memory, logic, and general knowledge. The more you play, the smarter you become!",
    },
    {
      icon: <FaRocket />,
      title: "Fast & Exciting",
      desc: "Quick rounds, countdown timers, and fast-paced challenges make every quiz session thrilling!",
    },
    {
      icon: <FaUsers />,
      title: "Play With Friends",
      desc: "Invite friends and see who dominates the leaderboard. Friendly competition makes learning more fun!",
    },
    {
      icon: <FaLightbulb />,
      title: "Learn & Grow",
      desc: "Each quiz is a chance to learn something new. Improve your skills and knowledge every time you play!",
    },
  ];

  const blobs = [
    { color: "#ff7f50", size: 150, top: 10, left: 5, speed: 6 },
    { color: "#ffb347", size: 200, top: 70, left: 80, speed: 8 },
    { color: "#ff8c69", size: 100, top: 40, left: 50, speed: 5 },
  ];

  return (
    <>
      <GlobalStyle />
      <PageWrapper>
        {blobs.map((b, i) => (
          <Blob key={i} {...b} />
        ))}

        <Title>About QuizArena</Title>
        <Subtitle>
          QuizDuel is more than just a quiz app – it’s a fun way to challenge
          your mind, learn new things, and connect with friends!
        </Subtitle>

        <Timeline>
          {steps.map((step, index) => (
            <StepWrapper
              key={index}
              direction={index % 2 === 0 ? "left" : "right"}
              stepNumber={index + 1}
            >
              <Step direction={index % 2 === 0 ? "left" : "right"}>
                <IconWrapper>{step.icon}</IconWrapper>
                <StepContent>
                  <h2>{step.title}</h2>
                  <p>{step.desc}</p>
                </StepContent>
              </Step>
              <Dot />
            </StepWrapper>
          ))}
        </Timeline>

        <FunSection>
          <h2>Why You’ll Love QuizArena</h2>
          <p>
            Engaging, fun, and challenging – QuizDuel turns learning into an
            adventure. Test yourself and have fun along the way!
          </p>
        </FunSection>
      </PageWrapper>
    </>
  );
}

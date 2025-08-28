import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import styled, { keyframes } from "styled-components";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNavigate, useLocation } from "react-router-dom";
import { questions } from "./questions";

// Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

// Container
const TopicContainer = styled.div`
  padding: 1rem;
  background: linear-gradient(to right, #ffe5d3, #fffaf6);
  min-height: 100vh;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;

  @media (max-width: 768px) {
    padding: 1.5rem 1rem;
  }
`;

const CategorySection = styled.div`
  margin-bottom: 30px;
  @media (max-width: 768px) {
    font-size: 1.4rem;
  }
`;

// Category title
const CategoryTitle = styled.h2`
  font-size: 2rem;
  color: #dd511a;
  margin: 40px 0 20px;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 1.4rem;
  }
`;

// Topic cards
const TopicCard = styled.div`
  background: linear-gradient(135deg, #ffffffcc, #f0f0f0cc);
  border-radius: 20px;
  padding: 2rem 1rem;
  margin: 0 8px;
  text-align: center;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.5);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: all 0.4s ease;

  &:hover {
    transform: translateY(-10px) scale(1.05) rotate(-2deg);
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

// Icon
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

// Topic name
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

// Mode selection container
const ModeContainer = styled.div`
  text-align: center;
  margin-top: 3rem;
  animation: ${fadeIn} 0.8s ease;

  h2 {
    color: #dd511a;
    margin-bottom: 10px;

    @media (max-width: 768px) {
      font-size: 1.5rem;
    }
    @media (max-width: 480px) {
      font-size: 1.2rem;
    }
  }
`;

// Mode cards
const ModeCard = styled.div`
  display: inline-block;
  padding: 1.5rem 2.5rem;
  margin: 1rem;
  border-radius: 20px;
  font-size: 1.3rem;
  font-weight: 600;
  color: #fff;
  cursor: pointer;
  background: linear-gradient(
    135deg,
    ${(props) => props.gradient1},
    ${(props) => props.gradient2}
  );
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
  transition: all 0.4s ease;

  &:hover {
    transform: scale(1.1) rotate(-3deg);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
  }

  @media (max-width: 768px) {
    padding: 1rem 2rem;
    font-size: 1.1rem;
  }
`;

// Back button
const BackButton = styled.button`
  margin-top: 2rem;
  padding: 1.5rem 2.5rem;
  border-radius: 20px;
  font-size: 1.1rem;
  font-weight: 600;
  border: none;
  outline: none;
  color: #fff;
  background: linear-gradient(135deg, #feb47b, #ff7e5f);
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.15);
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-3px) scale(1.05);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
  }

  &:active {
    transform: scale(0.95);
  }

  @media (max-width: 768px) {
    padding: 1rem 2rem;
    font-size: 1rem;
  }
`;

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

const TopicSelection = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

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

  const handleTopicClick = (topicName) => {
    const topicQuestions = questions[topicName] || [];
    // Directly navigate to solo quiz
    navigate("/soloquiz", {
      state: { topic: topicName, questions: topicQuestions },
    });
  };

  return (
    <TopicContainer>
      <CategorySection>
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
    </TopicContainer>
  );
};

export default TopicSelection;

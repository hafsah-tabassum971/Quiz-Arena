import React, {useEffect} from "react";
import Slider from "react-slick";
import styled from "styled-components";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNavigate, useLocation } from "react-router-dom";
import { useCallback } from "react";

// ---------------- Container ----------------
const TopicContainer = styled.div`
  padding: 3rem 2rem;
  background: linear-gradient(to right, #ffe5d3, #fffaf6);
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  max-width: 1300px;
  margin: auto;

  @media (max-width: 768px) {
    padding: 1.5rem 1rem;
  }
`;

// ---------------- Signup Section ----------------
const SignupSection = styled.div`
  margin-bottom: 4rem;
  text-align: center;
  padding: 3rem 2rem;
  border-radius: 20px;
  background: linear-gradient(135deg, #d47955, #f5a97f);
  color: white;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);

  @media (max-width: 768px) {
    padding: 2rem 1rem;
  }

  @media (max-width: 480px) {
    padding: 1.5rem 1rem;
  }
`;

const SignupTitle = styled.h2`
  font-size: 2rem;
  margin-bottom: 1rem;

  @media (max-width: 768px) {
    font-size: 1.6rem;
  }

  @media (max-width: 480px) {
    font-size: 1.4rem;
  }
`;

const SignupText = styled.p`
  font-size: 1.1rem;
  margin-bottom: 2rem;
  color: #fff;

  @media (max-width: 768px) {
    font-size: 1rem;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
  }
`;

const SignupButton = styled.button`
  background-color: #fff;
  color: #dd511a;
  border: 2px solid #dd511a;
  padding: 0.9rem 1.8rem;
  border-radius: 25px;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: #dc4204;
    color: #fff;
    box-shadow: 0 4px 12px rgba(212, 140, 112, 0.3);
  }

  &:active {
    transform: scale(0.95);
  }

  @media (max-width: 480px) {
    width: 100%;
    padding: 0.8rem;
    font-size: 0.9rem;
  }
`;

// ---------------- Categories ----------------
const CategorySection = styled.div`
  margin-bottom: 10px;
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

// ---------------- Topic Card ----------------
const TopicCard = styled.div`
  background: linear-gradient(135deg, #ffffffcc, #f0f0f0cc);
  border-radius: 16px;
  padding: 2rem 1.2rem;
  margin: 0 10px;
  text-align: center;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.5);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  cursor: pointer;
  /* min-height: 220px; */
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

const Icon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
  transition: transform 0.3s ease;

  ${TopicCard}:hover & {
    transform: rotate(8deg) scale(1.15);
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

// ---------------- Data ----------------
const categories = {
  Programming: [
    { name: "JavaScript", icon: "🟨" },
    { name: "React", icon: "⚛️" },
    { name: "CSS", icon: "🎨" },
    { name: "HTML", icon: "📄" },
    { name: "Python", icon: "🐍" },
    { name: "Java", icon: "☕" },
    { name: "C++", icon: "💻" },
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

// ---------------- Component ----------------
const Topics = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 3 } },
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  const navigate = useNavigate();
        const location = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  
  const SignUp = useCallback(() => {
    navigate("/auth");
  }, [navigate]);

  return (
    <TopicContainer>
      {/* Signup CTA */}
      <SignupSection>
        <SignupTitle>Ready to Test Your Knowledge?</SignupTitle>
        <SignupText>
          Sign up now to start playing quizzes, track your progress, and compete
          with friends!
        </SignupText>
        <SignupButton onClick={SignUp}>Sign Up</SignupButton>
      </SignupSection>

      {/* Categories */}
      <CategorySection>
        {Object.keys(categories).map((category) => (
          <div key={category}>
            <CategoryTitle>{category}</CategoryTitle>
            <Slider {...settings}>
              {categories[category].map((topic) => (
                <TopicCard key={topic.name}>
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

export default Topics;

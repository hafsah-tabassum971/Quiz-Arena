import React, { useState } from "react";
import styled, { keyframes } from "styled-components";
import { createAvatar } from "@dicebear/core";
import { micah } from "@dicebear/collection";

// ===== Animations =====
const float = keyframes`
  0% { transform: translateY(0px);}
  50% { transform: translateY(-10px);}
  100% { transform: translateY(0px);}
`;

const bounce = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.15); }
`;

// ===== Styled Components =====
const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 1rem;
  font-family: "Comic Sans MS", cursive, sans-serif;
  background: #f9f9f9;
  min-height: 100vh;
`;

const Title = styled.h1`
  font-size: 3rem;
  color: #ff5ca2;
  text-shadow: 2px 2px #fff3e6;
  margin-bottom: 1.5rem;
  @media (max-width: 768px) {
    font-size: 2.2rem;
  }

  @media (max-width: 480px) {
    font-size: 1.7rem;
  }
`;

const Subtitle = styled.h2`
  font-size: 1.5rem;
  margin: 1.5rem 0 1rem 0;
  color: #3c3cce;
  text-shadow: 1px 1px #fff;
  @media (max-width: 768px) {
    font-size: 1.3rem;
  }

  @media (max-width: 480px) {
    font-size: 1.1rem;
  }
`;

const AvatarWrapper = styled.div`
  margin-bottom: 2rem;
  width: 230px;
  height: 230px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${(props) => props.bgColor || "#fff"};
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.25);
  animation: ${float} 3s ease-in-out infinite;

  img {
    width: 90%;
    height: 90%;
    border-radius: 50%;
    transition: transform 0.3s;
  }

  &:hover img {
    transform: rotate(-5deg) scale(1.05);
  }
  @media (max-width: 900px) {
    width: 120px;
    height: 120px;
  }
  /* @media (max-width: 600px) {
    width: 80px;
    height: 80px;
  } */
`;

const OptionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(70px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
  width: 100%;
  max-width: 600px;
  @media (max-width: 850px) {
    /* 3 rows layout on small screens */
    grid-template-columns: repeat(5, 1fr);
    grid-auto-rows: 70px; /* height of each avatar */
    justify-items: center;
  }
  @media (max-width: 480px) {
    /* 3 rows layout on small screens */
    grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: 70px; /* height of each avatar */
    justify-items: center;
  }
`;

const AvatarOption = styled.div`
  width: 70px;
  height: 70px;
  border-radius: 50%;
  border: ${(props) =>
    props.$active ? "4px solid #ff5ca2" : "2px dashed #ccc"};
  background: ${(props) => props.bgColor};
  box-shadow: ${(props) =>
    props.$active
      ? "0 8px 20px rgba(255, 92, 162, 0.5)"
      : "0 3px 12px rgba(0,0,0,0.1)"};
  cursor: pointer;
  overflow: hidden;
  transition: all 0.3s;
  animation: ${bounce} 2s ease-in-out infinite;

  &:hover {
    transform: scale(1.2) rotate(-5deg);
    box-shadow: 0 10px 25px rgba(255, 92, 162, 0.5);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
  }

  @media (max-width: 768px) {
    width: 60px;
    height: 60px;
  }

  @media (max-width: 480px) {
    width: 50px;
    height: 50px;
  }
`;

const SaveButton = styled.button`
  margin-top: 2rem;
  padding: 16px 40px;
  background: linear-gradient(45deg, #ff5ca2, #ffa05c);
  color: #fff;
  font-weight: 700;
  font-size: 1.3rem;
  border: none;
  border-radius: 32px;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(255, 92, 162, 0.5);
  transition: all 0.3s;

  &:hover {
    transform: scale(1.1) rotate(-2deg);
    box-shadow: 0 12px 30px rgba(255, 92, 162, 0.7);
  }
  @media (max-width: 768px) {
    font-size: 1.1rem;
    padding: 14px 32px;
  }

  @media (max-width: 480px) {
    font-size: 1rem;
    padding: 12px 28px;
  }
`;

// ===== Seeds & Colors =====
const seeds = [
  "Alice",
  "Benjamin",
  "Clara",
  "David",
  "Ella",
  "Felix",
  "Grace",
  "Henry",
  "Isla",
  "Jack",
  "Luna",
  "Mason",
  "Nora",
  "Oliver",
  "Penelope",
  "Quinn",
  "Ruby",
  "Samuel",
  "Tara",
  "Victor",
  "Sophia",
  "Leo",
  "Mila",
  "Ethan",
];

const colors = [
  "#F9CACA",
  "#FFD8A9",
  "#FFE29A",
  "#C3E4FF",
  "#B0FFC9",
  "#E3B0FF",
  "#FFB0CE",
  "#C0FFD8",
  "#FFF3B0",
  "#D4CFFF",
  "#FFA0A0",
  "#FFD580",
  "#A0E4FF",
  "#A0FFC8",
  "#DDA0FF",
  "#FFB0A0",
  "#B0FFD8",
  "#FFE4A0",
  "#FFC0E0",
];

// ===== Main Component =====
const Avatar = ({ onSaveAvatar }) => {
  const [seed, setSeed] = useState(seeds[0]);
  const avatarSVG = createAvatar(micah, { seed }).toString();
  const seedIndex = seeds.indexOf(seed);
  const bgColor = colors[seedIndex % colors.length];

  const handleSave = () => {
    const avatarData = `data:image/svg+xml;utf8,${encodeURIComponent(
      avatarSVG
    )}`;
    if (onSaveAvatar) onSaveAvatar(avatarData);
    alert("🎉 Avatar saved!");
  };

  return (
    <Container>
      <Title>Choose Your Avatar!</Title>

      <AvatarWrapper bgColor={bgColor}>
        <img
          src={`data:image/svg+xml;utf8,${encodeURIComponent(avatarSVG)}`}
          alt="Avatar"
        />
      </AvatarWrapper>

      <Subtitle>Pick Your Favorite</Subtitle>
      <OptionsGrid>
        {seeds.map((s, i) => {
          const miniSVG = createAvatar(micah, { seed: s }).toString();
          const miniData = `data:image/svg+xml;utf8,${encodeURIComponent(
            miniSVG
          )}`;
          const miniBg = colors[i % colors.length];

          return (
            <AvatarOption
              key={s}
              $active={seed === s}
              bgColor={miniBg}
              onClick={() => setSeed(s)}
            >
              <img src={miniData} alt={s} />
            </AvatarOption>
          );
        })}
      </OptionsGrid>

      <SaveButton onClick={handleSave}>💾 Save Avatar</SaveButton>
    </Container>
  );
};

export default Avatar;

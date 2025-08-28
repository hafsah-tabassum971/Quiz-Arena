import React, { useEffect, useState } from "react";
import styled, { keyframes } from "styled-components";
import { useLocation } from "react-router-dom";

import { FaTrophy, FaMedal } from "react-icons/fa";
import { db } from "../firebase";
import { collection, query, orderBy, limit, getDocs } from "firebase/firestore";

// Animations
const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Container = styled.div`
  padding: 2rem;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  background: #f0f4f8;
  min-height: 100vh;
  @media (max-width: 768px) {
    padding: 1.5rem;
  }
`;

const Header = styled.h1`
  color: #dd511a;
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  @media (max-width: 768px) {
    font-size: 1.5rem;
    gap: 0.3rem;
  }
`;

const LeaderboardList = styled.div`
  display: grid;
  gap: 1rem;
`;

const LeaderboardItem = styled.div`
  display: flex;
  align-items: center;
  background: ${(props) =>
    props.$rank === 1 ? "#fff5e6" : props.$rank === 2 ? "#f0f8ff" : "#ffffff"};
  padding: 1rem 1.5rem;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  animation: ${fadeInUp} 0.5s ease forwards;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  }

  @media (max-width: 768px) {
    flex-direction: row;
    align-items: flex-start;
    padding: 0.8rem;
  }
`;

const Rank = styled.div`
  font-size: ${(props) => (props.$rank <= 3 ? "1.6rem" : "1.2rem")};
  font-weight: bold;
  width: 50px;
  text-align: center;
  color: ${(props) =>
    props.$rank === 1 ? "#d4af37" : props.$rank === 2 ? "#c0c0c0" : "#cd7f32"};
  @media (max-width: 768px) {
    width: auto;
    font-size: 1.2rem;
    margin: 20px auto 20px auto; /* center horizontally and give spacing below */
    text-align: center;
  }
`;

const AvatarLetter = styled.div`
  width: ${(props) => (props.$rank <= 3 ? "70px" : "50px")};
  height: ${(props) => (props.$rank <= 3 ? "70px" : "50px")};
  border-radius: 50%;
  margin: 0 1rem;
  border: 2px solid
    ${(props) =>
      props.$rank === 1
        ? "#d4af37"
        : props.$rank === 2
        ? "#c0c0c0"
        : props.$rank === 3
        ? "#cd7f32"
        : "#d47955"};
  background: #7f8c8d;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: ${(props) => (props.$rank <= 3 ? "1.8rem" : "1.2rem")};
  color: #fff;
  text-transform: uppercase;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
  }
`;

const UserInfo = styled.div`
  flex-grow: 1;
`;

const UserName = styled.h3`
  margin: 0;
  color: #34495e;
  font-size: ${(props) => (props.$rank <= 3 ? "1.2rem" : "1rem")};
`;

const UserPoints = styled.p`
  margin: 0;
  font-size: 0.9rem;
  color: #7f8c8d;

  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 0.2rem;
  }
`;

const PointsBarContainer = styled.div`
  flex: 1;
  height: 12px;
  background: #ecf0f1;
  border-radius: 6px;
  overflow: hidden;
  margin-left: 1rem;
  @media (max-width: 900px) {
    display: none;
  }
`;

const PointsBar = styled.div`
  height: 100%;
  background: #d47955;
  border-radius: 6px;
  width: ${(props) => props.$width}%;
  transition: width 0.5s ease;
  @media (max-width: 768px) {
    display: none;
  }
`;

const Leaderboard = ({ showHeader = true }) => {
  const [leaderboard, setLeaderboard] = useState([]);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const usersMap = {};

        const battleSnapshot = await getDocs(
          query(
            collection(db, "leaderboard"),
            orderBy("totalPoints", "desc"),
            limit(20)
          )
        );
        battleSnapshot.docs.forEach((docSnap) => {
          const uid = docSnap.id;
          usersMap[uid] = {
            points: docSnap.data().totalPoints || 0,
            timeTaken: docSnap.data().lastTime || 0,
          };
        });

        const soloSnapshot = await getDocs(collection(db, "soloQuizzes"));
        soloSnapshot.docs.forEach((docSnap) => {
          const { userId, score = 0 } = docSnap.data();
          if (!usersMap[userId]) usersMap[userId] = { points: 0, timeTaken: 0 };
          usersMap[userId].points += score;
        });

        const usersSnapshot = await getDocs(collection(db, "users"));
        const allUsers = {};
        usersSnapshot.docs.forEach((doc) => {
          allUsers[doc.id] = doc.data();
        });

        const merged = Object.entries(usersMap)
          .filter(([uid]) => allUsers[uid])
          .map(([uid, data]) => ({
            id: uid,
            name: allUsers[uid]?.name || "Anonymous",
            avatar: allUsers[uid]?.avatar || null,
            points: data.points,
            timeTaken: data.timeTaken,
          }));

        merged.sort((a, b) => b.points - a.points);
        setLeaderboard(merged.slice(0, 10));
      } catch (error) {
        console.error("Error fetching leaderboard:", error);
      }
    };

    fetchLeaderboard();
  }, []);

  const maxPoints =
    leaderboard.length > 0 ? Math.max(...leaderboard.map((u) => u.points)) : 1;

  return (
    <Container>
      {showHeader && (
        <Header>
          <FaTrophy /> Leaderboard
        </Header>
      )}
      <LeaderboardList>
        {leaderboard.map((user, idx) => (
          <LeaderboardItem key={user.id} $rank={idx + 1}>
            <Rank $rank={idx + 1}>
              {idx === 0 && <FaMedal color="#d4af37" />} {idx + 1}
            </Rank>

            <AvatarLetter $rank={idx + 1}>
              {user.avatar ? (
                <img src={user.avatar} alt={user.name} />
              ) : (
                user.name.charAt(0).toUpperCase()
              )}
            </AvatarLetter>

            <UserInfo>
              <UserName $rank={idx + 1}>{user.name}</UserName>
              <UserPoints>
                {user.points} pts | Time: {user.timeTaken}s
              </UserPoints>
            </UserInfo>

            <PointsBarContainer>
              <PointsBar $width={(user.points / maxPoints) * 100} />
            </PointsBarContainer>
          </LeaderboardItem>
        ))}
      </LeaderboardList>
    </Container>
  );
};

export default Leaderboard;

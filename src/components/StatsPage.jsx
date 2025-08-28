import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { getAuth } from "firebase/auth";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase";
import {
  FaGamepad,
  FaTrophy,
  FaUsers,
  FaAward,
  FaMedal,
  FaShieldAlt,
  FaBolt,
  FaGem,
  FaCrown,
  FaUnlock,
} from "react-icons/fa";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

const ALL_ACHIEVEMENTS = [
  { name: "Explorer", icon: <FaMedal color="#facc15" />, goal: 1 },
  { name: "Rookie", icon: <FaShieldAlt color="#3b82f6" />, goal: 5 },
  { name: "Quiz Master", icon: <FaBolt color="#ef4444" />, goal: 50 },
  { name: "Warrior", icon: <FaGem color="#a855f7" />, goal: 20 },
  { name: "Collector", icon: <FaTrophy color="#f97316" />, goal: 500 },
  { name: "Legend", icon: <FaCrown color="#eab308" />, goal: 2000 },
];

// ---------------- Styled Components ----------------
const Container = styled.div`
  padding: 1rem;

  @media (max-width: 1024px) {
    padding: 1.2rem;
  }

  @media (max-width: 768px) {
    padding: 0.7rem;
  }
`;

const Title = styled.h1`
  color: #dd511a;
  font-size: 2rem;

  @media (max-width: 1024px) {
    font-size: 1.75rem;
  }

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const Subtitle = styled.p`
  color: #7f8c8d;
  margin-top: 0.5rem;
  font-size: 1rem;

  @media (max-width: 1024px) {
    font-size: 0.9rem;
  }

  @media (max-width: 768px) {
    font-size: 0.85rem;
  }
`;

const StatsGrid = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-top: 2rem;

  @media (max-width: 1024px) {
    gap: 0.8rem;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    margin-top: 1rem;
  }
`;

const StatCard = styled.div`
  flex: 1 1 200px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  text-align: center;
  padding: 1.5rem;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-5px);
  }

  svg {
    color: #dd511a;
    font-size: 2rem;
    margin-bottom: 0.5rem;

    @media (max-width: 1024px) {
      font-size: 1.75rem;
    }

    @media (max-width: 768px) {
      font-size: 1.5rem;
    }
  }

  @media (max-width: 1024px) {
    flex: 1 1 45%;
    padding: 1.2rem;
  }

  @media (max-width: 768px) {
    flex: 1 1 100%;
    padding: 1rem;
  }
`;

const StatNumber = styled.h2`
  font-size: 2rem;
  margin: 0.5rem 0;

  @media (max-width: 1024px) {
    font-size: 1.75rem;
  }

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const StatLabel = styled.p`
  color: #7f8c8d;
  margin: 0;

  @media (max-width: 1024px) {
    font-size: 0.95rem;
  }

  @media (max-width: 768px) {
    font-size: 0.85rem;
  }
`;

const ProgressBar = styled.div`
  background: #eee;
  border-radius: 10px;
  overflow: hidden;
  margin-top: 1rem;
`;

const Progress = styled.div`
  height: 10px;
  width: ${(props) => props.width || "0%"};
  background: #dd511a;

  @media (max-width: 768px) {
    height: 8px;
  }
`;

const AchievementsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 0.8rem;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const AchievementCard = styled.div`
  background: ${(props) =>
    props.unlocked ? "linear-gradient(135deg, #f3f4f6, #f3f4f6)" : "#f3f4f6"};
  border-radius: 12px;
  padding: 0.8rem;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  transition: 0.2s ease-in-out;
  box-shadow: ${(props) =>
    props.unlocked ? "0 4px 12px rgba(34,197,94,0.3)" : "none"};

  &:hover {
    transform: translateY(-3px);
  }

  svg {
    @media (max-width: 768px) {
      font-size: 1.2rem;
    }
  }
`;

const AchievementInfo = styled.div`
  flex: 1;
`;

const AchievementName = styled.p`
  font-weight: 600;
  margin: 0;
  font-size: 0.9rem;
  text-align: left;
  color: ${(props) => (props.unlocked ? "#166534" : "#374151")};

  display: flex;
  align-items: center;
  gap: 0.3rem;

  @media (max-width: 768px) {
    font-size: 0.8rem;
  }
`;

const AchievementProgress = styled.div`
  margin-top: 0.3rem;
  background: #e5e7eb;
  border-radius: 6px;
  height: 8px;
  overflow: hidden;

  @media (max-width: 768px) {
    height: 6px;
  }
`;

const AchievementFill = styled.div`
  height: 100%;
  width: ${(props) => props.width || "0%"};
  background: ${(props) => (props.unlocked ? "#22c55e" : "#f59e0b")};
  transition: width 0.3s ease-in-out;
  border-radius: 6px;
`;

const ChartWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 1rem 0;

  @media (max-width: 1024px) {
    transform: scale(0.9);
    margin: 0.8rem 0;
  }

  @media (max-width: 768px) {
    transform: scale(0.8);
    margin: 0.5rem 0;
  }
`;

// ---------------- StatsPage Component ----------------
export default function StatsPage() {
  const [fullName, setFullName] = useState("");
  const [stats, setStats] = useState({
    soloQuizzes: 0,
    battleQuizzes: 0,
    totalPoints: 0,
    achievements: [],
  });

  const auth = getAuth();

  useEffect(() => {
    const fetchStats = async () => {
      const user = auth.currentUser;
      if (!user) return;

      setFullName(user.displayName || "User");

      try {
        let soloCount = 0,
          soloPoints = 0;
        let battleCount = 0,
          battlePoints = 0;

        // Solo quizzes
        const soloQuery = query(
          collection(db, "soloQuizzes"),
          where("userId", "==", user.uid)
        );
        const soloSnapshot = await getDocs(soloQuery);
        soloCount = soloSnapshot.size;
        soloSnapshot.forEach((doc) => {
          soloPoints += doc.data().score || 0;
        });

        // Battle quizzes
        const battleQuery = query(
          collection(db, "sessions"),
          where("players", "array-contains", user.uid)
        );
        const battleSnapshot = await getDocs(battleQuery);
        battleCount = battleSnapshot.size;
        battleSnapshot.forEach((doc) => {
          const data = doc.data();
          if (data.scores && data.scores[user.uid] !== undefined) {
            battlePoints += data.scores[user.uid];
          }
          if (Array.isArray(data.players)) {
            const player = data.players.find((p) => p.id === user.uid);
            if (player) battlePoints += player.score || 0;
          }
        });

        const totalPoints = soloPoints + battlePoints;

        // Achievements
        const newAchievements = [];
        if (soloCount >= 1) newAchievements.push("Explorer");
        if (battleCount >= 1) newAchievements.push("Rookie");
        if (soloCount >= 10) newAchievements.push("Quiz Master");
        if (battleCount >= 5) newAchievements.push("Warrior");
        if (totalPoints >= 100) newAchievements.push("Collector");
        if (totalPoints >= 500) newAchievements.push("Legend");

        setStats({
          soloQuizzes: soloCount,
          battleQuizzes: battleCount,
          totalPoints,
          achievements: newAchievements,
        });
      } catch (err) {
        console.error("Error fetching stats:", err);
      }
    };

    fetchStats();
  }, [auth]);

  // Chart data
  const totalAchievements = ALL_ACHIEVEMENTS.length;
  const unlocked = stats.achievements.length;
  const locked = totalAchievements - unlocked;
  const chartData = [
    { name: "Unlocked", value: unlocked },
    { name: "Locked", value: locked },
  ];
  const COLORS = ["#22c55e", "#d1d5db"];

  return (
    <Container>
      <Title>Welcome, {fullName}!</Title>
      <Subtitle>Here's a detailed summary of your account</Subtitle>

      <StatsGrid>
        <StatCard>
          <FaGamepad />
          <StatNumber>{stats.soloQuizzes}</StatNumber>
          <StatLabel>Solo Quizzes Played</StatLabel>
          <ProgressBar>
            <Progress width={`${Math.min(stats.soloQuizzes * 10, 100)}%`} />
          </ProgressBar>
        </StatCard>

        <StatCard>
          <FaUsers />
          <StatNumber>{stats.battleQuizzes}</StatNumber>
          <StatLabel>Battle Quizzes Played</StatLabel>
          <ProgressBar>
            <Progress width={`${Math.min(stats.battleQuizzes * 10, 100)}%`} />
          </ProgressBar>
        </StatCard>

        <StatCard>
          <FaTrophy />
          <StatNumber>{stats.totalPoints}</StatNumber>
          <StatLabel>Total Points</StatLabel>
          <ProgressBar>
            <Progress width={`${Math.min(stats.totalPoints / 5, 100)}%`} />
          </ProgressBar>
        </StatCard>

        <StatCard>
          <FaAward />
          <StatNumber>{stats.achievements.length}</StatNumber>
          <StatLabel>Achievements</StatLabel>

          <ChartWrapper>
            <PieChart width={200} height={200}>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ChartWrapper>

          <AchievementsGrid>
            {ALL_ACHIEVEMENTS.map((ach, i) => {
              const isUnlocked = stats.achievements.includes(ach.name);
              let progressValue = 0;
              if (ach.name === "Explorer")
                progressValue = Math.min(
                  (stats.soloQuizzes / ach.goal) * 100,
                  100
                );
              if (ach.name === "Rookie")
                progressValue = Math.min(
                  (stats.battleQuizzes / ach.goal) * 100,
                  100
                );
              if (ach.name === "Quiz Master")
                progressValue = Math.min(
                  (stats.soloQuizzes / ach.goal) * 100,
                  100
                );
              if (ach.name === "Warrior")
                progressValue = Math.min(
                  (stats.battleQuizzes / ach.goal) * 100,
                  100
                );
              if (ach.name === "Collector")
                progressValue = Math.min(
                  (stats.totalPoints / ach.goal) * 100,
                  100
                );
              if (ach.name === "Legend")
                progressValue = Math.min(
                  (stats.totalPoints / ach.goal) * 100,
                  100
                );

              return (
                <AchievementCard key={i} unlocked={isUnlocked}>
                  {ach.icon}
                  <AchievementInfo>
                    <AchievementName unlocked={isUnlocked}>
                      {ach.name}
                      {isUnlocked && (
                        <FaUnlock
                          color="#22c55e"
                          size={14}
                          style={{ position: "relative", top: "4px" }}
                        />
                      )}
                    </AchievementName>
                    <AchievementProgress>
                      <AchievementFill
                        width={`${progressValue}%`}
                        unlocked={isUnlocked}
                      />
                    </AchievementProgress>
                  </AchievementInfo>
                </AchievementCard>
              );
            })}
          </AchievementsGrid>
        </StatCard>
      </StatsGrid>
    </Container>
  );
}

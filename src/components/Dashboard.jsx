import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { FaTrophy, FaUsers, FaCog, FaChartPie } from "react-icons/fa";
import Avatar from "./Avatar";
import { getAuth, signOut, onAuthStateChanged } from "firebase/auth";
import { useNavigate, useLocation } from "react-router-dom";
import StatsPage from "./StatsPage";
import Leaderboard from "./Leaderboard";
import { db, auth } from "../firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";

// ---------------- Styled Components ----------------
const Layout = styled.div`
  display: flex;
  min-height: 100vh;
  background: #f5f6fa;
  font-family: "Segoe UI", sans-serif;
`;

const Sidebar = styled.div`
  width: 260px;
  min-height: 100vh;
  background: linear-gradient(135deg, #ffecd2, #ffe5d3);
  color: #dd511a;
  padding: 2rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    width: 70px; /* mobile narrow sidebar */
    padding: 1rem 0.3rem;
    /* border-radius: 20px; */
    position: sticky;
    /* top: 11%; */
    /* left: 10px; */
    display: flex;
    flex-direction: column;
    align-items: center;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    background: #fff;
    /* z-index: 1000; */
  }
`;

const NavItem = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  padding: 12px 15px;
  margin-bottom: 12px;
  border-radius: 12px;
  cursor: pointer;
  transition: 0.2s;
  color: ${(props) => (props.active ? "#fff" : "#dd511a")};
  background: ${(props) => (props.active ? "#D47955" : "transparent")};

  &:hover {
    background: rgba(212, 121, 85, 0.15);
    color: #d47955;
  }

  svg {
    margin-right: 10px;
  }

  @media (max-width: 768px) {
    padding: 12px;
    justify-content: center;
    width: 70%;

    svg {
      margin: 0;
      font-size: 1.5rem;
    }
    span {
      display: none; /* hide text on mobile, only show icons */
    }
    background: ${(props) => (props.active ? "#D47955" : "transparent")};
    color: ${(props) => (props.active ? "#fff" : "#dd511a")};
  }
`;

const ProfileWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    display: none; /* hide profile in mobile sidebar */
  }
`;

const AvatarCircle = styled.div`
  position: relative;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: #d19178;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #bdc3c7;
  font-size: 2rem;
  overflow: hidden;
  border: 3px solid #d06c45;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: 768px) {
    width: 50px;
    height: 50px;
    font-size: 1.2rem;
    border: 2px solid #d06c45;
  }
`;

const UserName = styled.h3`
  margin-top: 10px;
  font-size: 1.1rem;
  color: #dd511a;

  @media (max-width: 768px) {
    font-size: 0.8rem;
  }
`;

const UserEmail = styled.p`
  margin: 3px 0 0 0;
  font-size: 0.9rem;
  color: #7f8c8d;

  @media (max-width: 768px) {
    display: none; /* hide text on mobile sidebar */
  }
`;

const Main = styled.div`
  flex: 1;
  padding: 2rem;

  @media (max-width: 768px) {
    padding: 1rem;
    margin-left: 5px; /* leave space for mobile sidebar */
  }
`;

const MobileProfileWrapper = styled.div`
  display: none; /* hidden on desktop */
  flex-direction: column;
  align-items: center;
  margin-bottom: 1.5rem;

  @media (max-width: 768px) {
    display: flex; /* show only on mobile */
  }
`;

// ---------------- Dashboard Component ----------------
export default function Dashboard() {
  const [avatar, setAvatar] = useState(null);
  const [activePage, setActivePage] = useState("stats");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setFullName(user.displayName || "User");
        setEmail(user.email || "");

        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          if (data.avatar) setAvatar(data.avatar);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  const handleSaveAvatar = async (imgUrl) => {
    const user = auth.currentUser;
    if (!user) return alert("User not logged in.");

    setAvatar(imgUrl);
    try {
      await setDoc(
        doc(db, "users", user.uid),
        {
          avatar: imgUrl,
          name: user.displayName || "User",
          email: user.email || "",
        },
        { merge: true }
      );
    } catch (err) {
      console.error("Error saving avatar:", err);
      alert("Failed to save avatar. Check Firestore rules.");
    }
  };

  const renderContent = () => {
    switch (activePage) {
      case "stats":
        return <StatsPage />;
      case "rankings":
        return <Leaderboard showHeader={false} />; // hide header
      case "avatar":
        return <Avatar onSaveAvatar={handleSaveAvatar} />;
      default:
        return <h1>Dashboard</h1>;
    }
  };

  return (
    <Layout>
      <Sidebar>
        {/* Mobile Profile Section */}
        <MobileProfileWrapper>
          <AvatarCircle>
            {avatar ? (
              <img src={avatar} alt="User Avatar" />
            ) : (
              <span style={{ color: "#bdc3c7", fontWeight: "bold" }}>
                {fullName.charAt(0).toUpperCase()}
              </span>
            )}
          </AvatarCircle>
          <UserName>{fullName}</UserName>
        </MobileProfileWrapper>

        {/* Desktop Profile Section */}
        <ProfileWrapper>
          <AvatarCircle>
            {avatar ? (
              <img src={avatar} alt="User Avatar" />
            ) : (
              <span style={{ color: "#bdc3c7", fontWeight: "bold" }}>
                {fullName.charAt(0).toUpperCase()}
              </span>
            )}
          </AvatarCircle>
          <UserName>{fullName}</UserName>
          <UserEmail>{email}</UserEmail>
        </ProfileWrapper>

        {/* Navigation Items */}
        <NavItem
          active={activePage === "stats"}
          onClick={() => setActivePage("stats")}
        >
          <FaChartPie />
          <span>Stats</span>
        </NavItem>

        <NavItem
          active={activePage === "rankings"}
          onClick={() => setActivePage("rankings")}
        >
          <FaTrophy />
          <span>Rankings</span>
        </NavItem>

        <NavItem
          active={activePage === "avatar"}
          onClick={() => setActivePage("avatar")}
        >
          <FaUsers />
          <span>Avatar</span>
        </NavItem>

        <NavItem
          onClick={async () => {
            try {
              await signOut(auth);
              navigate("/auth");
            } catch (error) {
              console.error("Logout failed:", error);
              alert("Failed to log out. Try again.");
            }
          }}
        >
          <FaCog />
          <span>Logout</span>
        </NavItem>
      </Sidebar>

      <Main>{renderContent()}</Main>
    </Layout>
  );
}

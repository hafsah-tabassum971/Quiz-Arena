import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { FaBars, FaTimes, FaSearch } from "react-icons/fa";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";

const Container = styled.div`
  /* width: 100%; */
  background-color: #d47955;
  padding: 1.3rem 2rem 1.3rem 0rem;
  position: relative;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  display: flex; /* enable flexbox */
  justify-content: space-between; /* push left & right apart */
  align-items: center; /* vertically center */
`;

// Logo section
const LeftSection = styled.div``;

const LogoWrapper = styled.div`
  height: 60px; /* fixed navbar height */
  width: 200px; /* desired maximum width */
  display: flex;
  padding-left: 25px; /* optional: small spacing from edge */
  z-index: 1;
  align-items: center;
  justify-content: center; /* center logo horizontally */
  overflow: hidden;
  @media (max-width: 768px) {
    max-width: 180px; /* shrink a bit on smaller screens */
  }
  @media (max-width: 590px) {
    max-width: 150px; /* shrink a bit on smaller screens */
  }
`;

const Logo = styled.img`
  max-width: 100%; /* scale down to fit wrapper width */
  width: auto; /* maintain aspect ratio */
  object-fit: contain;
  cursor: pointer;

  @media (max-width: 480px) {
    max-width: 80%; /* even smaller on mobile */
  }
`;

// Right section (desktop + tablet)
const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media (max-width: 900px) {
    gap: 8px;
  }

  @media (max-width: 768px) {
    display: none; /* hide only on small mobile */
  }
`;

// NavLink tweaks
const NavLink = styled(Link)`
  text-decoration: none;
  color: white;
  font-weight: 600;
  font-size: 1rem;
  padding: 11px 10px;
  border-radius: 8px;
  transition: all 0.2s ease;

  &:hover {
    color: #dd511a;
    background-color: white;
  }

  &:active {
    transform: scale(0.95);
  }

  @media (max-width: 1024px) {
    font-size: 0.8rem;
    padding: 6px 8px;
  }

  @media (max-width: 920px) {
    font-size: 0.6rem;
    padding: 6px 8px;
  }
`;

// Search box responsiveness
const SearchWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 180px;

  @media (max-width: 1024px) {
    width: 150px;
  }

  @media (max-width: 900px) {
    width: 120px;
  }
  @media (max-width: 768px) {
    width: 120px;
  }

  @media (max-width: 600px) {
    width: 100%;
  }
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 0.4rem 2rem 0.4rem 0.8rem;
  border: 1.5px solid #d47955;
  border-radius: 20px;
  font-size: 0.85rem;
  outline: none;

  &:focus {
    border-color: #dd511a;
  }

  @media (max-width: 900px) {
    font-size: 0.8rem;
    padding: 0.35rem 1.8rem 0.35rem 0.7rem;
  }
`;

// Login button tweaks
const LoginButton = styled(Link)`
  background-color: #fff;
  color: #dd511a;
  border: 2px solid #d47955;
  padding: 0.7rem 1rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;

  &:hover {
    background-color: #dc4204;
    color: #fff;
  }

  @media (max-width: 1024px) {
    font-size: 0.8rem;
    padding: 0.4rem 0.8rem;
  }
  @media (max-width: 920px) {
    font-size: 0.6rem;
    padding: 0.4rem 0.8rem;
  }
`;

const SearchIcon = styled(FaSearch)`
  position: absolute;
  right: 10px;
  color: #dd511a;
  cursor: pointer;
`;

// Mobile hamburger
const Hamburger = styled.div`
  display: none;
  font-size: 1.6rem;
  color: white;
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;

// Mobile search + hamburger container
const MobileControls = styled.div`
  display: none;
  align-items: center;
  gap: 10px;

  @media (max-width: 768px) {
    display: flex;
  }
`;

// Mobile search wrapper
const MobileSearchWrapper = styled(SearchWrapper)`
  width: 180px; /* wider by default for mobile */

  @media (max-width: 600px) {
    width: 220px; /* extra wide on small phones */
  }

  @media (max-width: 500px) {
    width: 170px; /* full width if very small */
  }
  @media (max-width: 420px) {
    width: 120px; /* full width if very small */
  }
`;

const Sidebar = styled.div`
  position: fixed; /* FIX: stays attached to viewport */
  top: 0; /* start at top */
  left: 0; /* stick to left */
  background-color: #d47955;
  width: 240px;
  height: 100vh;
  padding: 1.5rem;
  border-radius: 0 12px 12px 0;
  box-shadow: 2px 0 12px rgba(0, 0, 0, 0.2);
  display: ${(props) => (props.open ? "flex" : "none")};
  flex-direction: column;
  gap: 1rem;
  z-index: 9999; /* stay above everything */
  transition: transform 0.3s ease-in-out;

  /* Slide effect */
  transform: ${(props) => (props.open ? "translateX(0)" : "translateX(-100%)")};
`;
const CloseIcon = styled(FaTimes)`
  font-size: 1.8rem;
  color: white;
  cursor: pointer;
  align-self: flex-end;
  margin-bottom: 1rem;
  transition: color 0.2s ease;

  &:hover {
    color: #ffcccc;
  }
`;

const SidebarLink = styled(Link)`
  text-decoration: none;
  color: #dd511a;
  background-color: white;
  font-size: 1rem;
  font-weight: 500;
  padding: 0.6rem 1rem;
  border-radius: 8px;
  transition: background 0.3s, color 0.3s;

  /* &:hover {
    background-color: #fff;
    color: #db3e00;
  } */
`;

const Navbar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchSubmit = () => {
    const publicRoutes = [
      { keywords: ["home", "welcome"], path: "/" },
      { keywords: ["topics", "categories", "list"], path: "/topics" },
      { keywords: ["leaderboard", "scores", "ranking"], path: "/auth" },
    ];

    const privateRoutes = [
      { keywords: ["leaderboard", "scores", "ranking"], path: "/leaderboard" },
      {
        keywords: ["solo", "practice", "single", "quiz"],
        path: "/topicselection",
      },
      { keywords: ["battle", "1v1", "duel"], path: "/topicselection" },
      { keywords: ["dashboard", "account", "profile"], path: "/dashboard" },
    ];

    const routes = user ? [...privateRoutes, ...publicRoutes] : publicRoutes;
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const matchedRoute = routes.find((route) =>
      route.keywords.some((keyword) => normalizedQuery.includes(keyword))
    );

    if (matchedRoute) {
      navigate(matchedRoute.path);
      setSearchQuery("");
    } else {
      alert("No matching page found.");
      setSearchQuery("");
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <Container>
      <LeftSection>
        <Link to="/">
          <LogoWrapper>
            <Logo src="/logo4.png" alt="QuizDuel Logo" />
          </LogoWrapper>
        </Link>
      </LeftSection>

      {/* Desktop links */}
      <RightSection>
        {!user && <NavLink to="/">HOME</NavLink>}
        {!user && <NavLink to="/about">ABOUT</NavLink>}
        {!user && <NavLink to="/topics">CATEGORIES</NavLink>}
        {!user && <NavLink to="/auth">LEADERBOARD</NavLink>}

        {user && (
          <>
            <NavLink to="/dashboard">DASHBOARD</NavLink>
            <NavLink to="/topicselection">SOLO QUIZ</NavLink>
            <NavLink to="/battletopic">1V1 BATTLE</NavLink>
            <NavLink to="/leaderboard">LEADERBOARD</NavLink>
          </>
        )}

        <SearchWrapper>
          <SearchInput
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={handleSearchChange}
            onKeyDown={(e) => e.key === "Enter" && handleSearchSubmit()}
          />
          <SearchIcon onClick={handleSearchSubmit} />
        </SearchWrapper>

        {user ? (
          <LoginButton as="button" onClick={handleLogout}>
            LOGOUT
          </LoginButton>
        ) : (
          <LoginButton to="/auth">SIGN IN</LoginButton>
        )}
      </RightSection>

      {/* Mobile hamburger */}
      {/* <Hamburger onClick={toggleSidebar}>
        {sidebarOpen ? <FaTimes /> : <FaBars />}
      </Hamburger> */}

      {/* Mobile controls (hamburger + search) */}
      <MobileControls>
        <MobileSearchWrapper>
          <SearchInput
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={handleSearchChange}
            onKeyDown={(e) => e.key === "Enter" && handleSearchSubmit()}
          />
          <SearchIcon onClick={handleSearchSubmit} />
        </MobileSearchWrapper>

        <Hamburger onClick={toggleSidebar}>
          <FaBars />
        </Hamburger>
      </MobileControls>

      {/* Sidebar for small screens */}
      <Sidebar open={sidebarOpen}>
        <CloseIcon onClick={toggleSidebar} />

        {!user && (
          <SidebarLink to="/" onClick={toggleSidebar}>
            HOME
          </SidebarLink>
        )}
        {!user && (
          <SidebarLink to="/about" onClick={toggleSidebar}>
            ABOUT
          </SidebarLink>
        )}
        {!user && (
          <SidebarLink to="/topics" onClick={toggleSidebar}>
            CATEGORIES
          </SidebarLink>
        )}
        {!user && (
          <SidebarLink to="/auth" onClick={toggleSidebar}>
            LEADERBOARD
          </SidebarLink>
        )}

        {user && (
          <>
            <SidebarLink to="/dashboard" onClick={toggleSidebar}>
              DASHBOARD
            </SidebarLink>
            <SidebarLink to="/topicselection" onClick={toggleSidebar}>
              SOLO QUIZ
            </SidebarLink>
            <SidebarLink to="/battletopic" onClick={toggleSidebar}>
              1V1 BATTLE
            </SidebarLink>
            <SidebarLink to="/leaderboard" onClick={toggleSidebar}>
              LEADERBOARD
            </SidebarLink>
          </>
        )}

        {user ? (
          <LoginButton
            as="button"
            onClick={() => {
              handleLogout();
              toggleSidebar();
            }}
            style={{ fontSize: "1rem", textAlign: "left" }}
          >
            LOGOUT
          </LoginButton>
        ) : (
          <LoginButton
            to="/auth"
            onClick={toggleSidebar}
            style={{ fontSize: "1rem" }}
          >
            SIGN IN
          </LoginButton>
        )}
      </Sidebar>
    </Container>
  );
};

export default Navbar;

import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";
import { auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";

const FooterContainer = styled.footer`
  background: #d47955;
  padding: 3rem 1.5rem 2rem;
  border-top: 1px solid #d47955;
  /* width: 100%; */
`;

const FooterContent = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  text-align: center;
`;

const Logo = styled.h2`
  font-size: 2rem;
  color: white;
  margin-bottom: 1.5rem;

  @media (max-width: 768px) {
    font-size: 1.6rem;
  }
`;

const NavLinks = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1.2rem;
  margin-bottom: 1.5rem;

  @media (max-width: 480px) {
    flex-direction: row;
    gap: 0.8rem;
    align-items: center;
  }
`;

const FooterLink = styled(Link)`
  color: white;
  font-size: 0.95rem;
  text-decoration: none;
  position: relative;
  transition: color 0.3s ease;

  &::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -4px;
    width: 0%;
    height: 2px;
    background-color: white;
    transition: width 0.3s ease;
  }

  &:hover {
    color: #ffe5d3;
  }

  &:hover::after {
    width: 100%;
  }

  @media (max-width: 768px) {
    font-size: 0.9rem;
  }
`;

const SocialIcons = styled.div`
  display: flex;
  justify-content: center;
  gap: 1.2rem;
  margin-bottom: 1.5rem;

  @media (max-width: 480px) {
    gap: 0.8rem;
  }
`;

const IconLink = styled.a`
  color: white;
  font-size: 1.2rem;
  transition: transform 0.3s ease, color 0.3s ease;

  &:hover {
    transform: scale(1.1);
    color: #dc4204;
  }

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const Copyright = styled.p`
  font-size: 0.85rem;
  color: white;
  opacity: 0.8;

  @media (max-width: 480px) {
    font-size: 0.75rem;
  }
`;

const Footer = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <FooterContainer>
      <FooterContent>
        <Logo>QuizArena</Logo>

        <NavLinks>
          {!user && <FooterLink to="/">Home</FooterLink>}
          {!user && <FooterLink to="/about">About</FooterLink>}
          {!user && <FooterLink to="/topics">Topics</FooterLink>}

          {user ? (
            <>
              <FooterLink to="/dashboard">Dashboard</FooterLink>
              <FooterLink to="/topicselection">Solo Quiz</FooterLink>
              <FooterLink to="/battletopic">1v1 Battle</FooterLink>
              <FooterLink to="/leaderboard">Leaderboard</FooterLink>
            </>
          ) : (
            <FooterLink to="/auth">Login</FooterLink>
          )}
        </NavLinks>

        <SocialIcons>
          <IconLink href="#" target="_blank" rel="noreferrer">
            <FaFacebook />
          </IconLink>
          <IconLink href="#" target="_blank" rel="noreferrer">
            <FaInstagram />
          </IconLink>
          <IconLink href="#" target="_blank" rel="noreferrer">
            <FaTwitter />
          </IconLink>
          <IconLink href="#" target="_blank" rel="noreferrer">
            <FaLinkedin />
          </IconLink>
        </SocialIcons>

        <Copyright>
          &copy; {new Date().getFullYear()} QuizDuel. All rights reserved.
        </Copyright>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;

import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";
import styled, { keyframes } from "styled-components";

// Spinner animation
const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

// Centered container
const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 70vh;
  flex-direction: column;
`;

// Spinner style
const Spinner = styled.div`
  border: 6px solid #f3f3f3;
  border-top: 6px solid #d47955; // your theme color
  border-radius: 50%;
  width: 50px;
  height: 50px;
  animation: ${spin} 1s linear infinite;
`;

// Optional loader text
const LoaderText = styled.p`
  margin-top: 1rem;
  font-size: 1rem;
  color: #555;
`;

const ProtectedRoute = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading)
    return (
      <LoaderContainer>
        <Spinner />
        <LoaderText>Checking authentication...</LoaderText>
      </LoaderContainer>
    );

  if (!user) return <Navigate to="/auth" replace />;

  return children;
};

export default ProtectedRoute;

import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { auth } from "../firebase";
import { setPersistence, browserSessionPersistence } from "firebase/auth";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { FcGoogle } from "react-icons/fc";
import { useNavigate, useLocation } from "react-router-dom";
import { updateProfile } from "firebase/auth";

// Styled components
const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 1rem;
  background: linear-gradient(135deg, #ffecd2, #ffe5d3);
`;

const FormBox = styled.div`
  background: #fff;
  padding: 2.5rem 3rem;
  border-radius: 1rem;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  width: 400px;
  max-width: 100%;
  text-align: center;

  @media (max-width: 768px) {
    padding: 2rem 2rem;
    width: 90%;
  }

  @media (max-width: 480px) {
    padding: 1.5rem 1.5rem;
  }
`;

const Title = styled.h2`
  margin-bottom: 1.5rem;
  font-size: 1.8rem;
  color: #dd511a;

  @media (max-width: 480px) {
    font-size: 1.5rem;
  }
`;

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Input = styled.input`
  padding: 0.9rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  outline: none;
  transition: border 0.2s ease;

  &:focus {
    border-color: #dd511a;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
    padding: 0.8rem;
  }
`;

const Button = styled.button`
  padding: 0.9rem;
  background: #dd511a;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.3s ease;

  &:hover {
    background: #dc4204;
  }

  @media (max-width: 480px) {
    font-size: 0.95rem;
    padding: 0.8rem;
  }
`;

const GoogleButton = styled.button`
  margin-top: 1rem;
  width: 100%;
  padding: 0.9rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #fff;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.6rem;
  font-size: 1rem;
  transition: all 0.3s ease;

  &:hover {
    background: #f5f5f5;
  }

  @media (max-width: 480px) {
    font-size: 0.95rem;
    padding: 0.8rem;
  }
`;

const Divider = styled.p`
  margin: 1.2rem 0;
  font-size: 0.9rem;
  color: #888;
`;

const ToggleText = styled.p`
  margin-top: 1rem;
  font-size: 0.9rem;
  cursor: pointer;
  color: #dd511a;

  &:hover {
    text-decoration: underline;
  }

  @media (max-width: 480px) {
    font-size: 0.85rem;
  }
`;

const Message = styled.p`
  margin-top: 1rem;
  font-size: 0.9rem;
  color: ${(props) => (props.type === "error" ? "red" : "green")};
  text-align: center;

  @media (max-width: 480px) {
    font-size: 0.85rem;
  }
`;

// Component
export default function AuthForm() {
  const [isSignup, setIsSignup] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  // Toggle between login & signup
  const toggleMode = () => setIsSignup(!isSignup);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (message) setMessage(""); // clear error/success
  };

  // Handle email/password submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(""); // clear old messages

    try {
      if (isSignup) {
        if (formData.password !== formData.confirmPassword) {
          setMessage("Passwords do not match!");
          setMessageType("error");
          return;
        }
        if (formData.password.length < 6) {
          setMessage("Password should be at least 6 characters.");
          setMessageType("error");
          return;
        }
        // ✅ Create user and save full name
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          formData.email,
          formData.password
        );

        // ✅ Save full name in Firebase Auth
        await updateProfile(userCredential.user, {
          displayName: formData.name,
        });

        setMessage("Signup successful!");
        setMessageType("success");
        navigate("/dashboard");
      } else {
        await setPersistence(auth, browserSessionPersistence);
        await signInWithEmailAndPassword(
          auth,
          formData.email,
          formData.password
        );
        setMessage("Login successful!");
        setMessageType("success");
        navigate("/dashboard");
      }
    } catch (err) {
      console.error(err);
      if (
        err.code === "auth/invalid-credential" ||
        err.code === "auth/user-not-found" ||
        err.code === "auth/wrong-password"
      ) {
        setMessage("Invalid email or password.");
      } else if (err.code === "auth/weak-password") {
        setMessage("Password should be at least 6 characters.");
      } else {
        setMessage(err.message);
      }
      setMessageType("error");
    }
  };

  // Handle Google Sign-In
  const handleGoogleSignIn = async () => {
    try {
      // Set session-only persistence
      await setPersistence(auth, browserSessionPersistence);
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);

      alert("Google Sign-In successful!");
      navigate("/dashboard"); // redirect after Google login
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  return (
    <Container>
      <FormBox>
        <Title>{isSignup ? "Create Account" : "Login"}</Title>
        <StyledForm onSubmit={handleSubmit}>
          {isSignup && (
            <Input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          )}
          <Input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <Input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          {isSignup && (
            <Input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          )}
          {message && <Message type={messageType}>{message}</Message>}

          <Button type="submit">{isSignup ? "Sign Up" : "Login"}</Button>
        </StyledForm>

        {/* Only show Google Sign-In in Login mode */}
        {!isSignup && (
          <>
            <Divider>or</Divider>
            <GoogleButton type="button" onClick={handleGoogleSignIn}>
              <FcGoogle size={20} /> Continue with Google
            </GoogleButton>
          </>
        )}

        <ToggleText onClick={toggleMode}>
          {isSignup
            ? "Already have an account? Login"
            : "Don't have an account? Sign Up"}
        </ToggleText>
      </FormBox>
    </Container>
  );
}

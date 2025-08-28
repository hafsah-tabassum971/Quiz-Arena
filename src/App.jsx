import { Routes, Route } from "react-router-dom";
import "./App.css";
import styled, { keyframes } from "styled-components";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./ProtectedRoute";

import { useEffect, useState, Suspense, lazy } from "react";
import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";

// Lazy imports (code splitting)
const Auth = lazy(() => import("./components/Auth"));
const Home = lazy(() => import("./components/Home"));
const Topics = lazy(() => import("./components/Topics"));
const Dashboard = lazy(() => import("./components/Dashboard"));
const Leaderboard = lazy(() => import("./components/Leaderboard"));
const Battle = lazy(() => import("./components/Battle"));
const SoloQuizPage = lazy(() => import("./components/SoloQuizPage"));
const TopicSelection = lazy(() => import("./components/TopicSelection"));
const Chat = lazy(() => import("./components/Chat"));
const TopicSelectionBattle = lazy(() => import("./components/TopicSelectionBattle"));
const About = lazy(() => import("./components/About"));



// ---- Styled Loader ----
const spin = keyframes`
  100% { transform: rotate(360deg); }
`;

const LoaderWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 70vh;
`;

const Spinner = styled.div`
  width: 50px;
  height: 50px;
  border: 6px solid #ddd;
  border-top: 6px solid #d47955; /* match your theme */
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;


function App() {
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) setUserId(user.uid);
      else setUserId(null);
    });

    return () => unsubscribe();
  }, []);

  return (
    <>
      <Navbar />

      {/* Suspense fallback while lazy components load */}
<Suspense
        fallback={
          <LoaderWrapper>
            <Spinner />
          </LoaderWrapper>
        }
      >        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/topics" element={<Topics />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/leaderboard"
            element={
              <ProtectedRoute>
                <Leaderboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/battle"
            element={
              <ProtectedRoute>
                <Battle userId={userId} topicName="math" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/topicselection"
            element={
              <ProtectedRoute>
                <TopicSelection />
              </ProtectedRoute>
            }
          />
          <Route
            path="/battletopic"
            element={
              <ProtectedRoute>
                <TopicSelectionBattle />
              </ProtectedRoute>
            }
          />
          <Route
            path="/soloquiz"
            element={
              <ProtectedRoute>
                <SoloQuizPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/chat"
            element={
              <ProtectedRoute>
                <Chat />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Suspense>

      <Footer />
    </>
  );
}

export default App;

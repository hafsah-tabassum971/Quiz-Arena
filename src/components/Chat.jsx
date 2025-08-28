import React, { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  serverTimestamp,
  query,
  orderBy,
  doc,
  setDoc,
  getDoc,
} from "firebase/firestore";
import styled, { keyframes } from "styled-components";
import { MessageSquare } from "lucide-react";

// ---- Animations ----
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px);}
  to { opacity: 1; transform: translateY(0);}
`;

// ---- Styled Components ----

const PageWrapper = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #fbe4d8, #f6d7c4);
  /* /* display: flex; */
  /* justify-content: center;
  align-items: center; */
  padding: 1rem;
  @media (max-width: 768px) {
    padding: 0.6rem;
  }
  @media (max-width: 480px) {
    padding: 0.4rem;
  }
`;
const ChatContainer = styled.div`
  max-width: 700px;
  margin: 2rem auto;
  font-family: "Segoe UI", sans-serif;
  animation: ${fadeIn} 0.5s ease;
  padding: 0 1rem;

  @media (max-width: 768px) {
    max-width: 95%;
  }
`;

const ChatHeader = styled.h2`
  text-align: center;
  margin-bottom: 0.5rem;
  color: #dd511a;
  font-size: 1.8rem;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
  @media (max-width: 480px) {
    font-size: 1.3rem;
  }
`;

const Timer = styled.div`
  text-align: center;
  font-size: 0.9rem;
  color: #555;
  margin-bottom: 1rem;

  @media (max-width: 480px) {
    font-size: 0.8rem;
  }
`;

const MessagesBox = styled.div`
  border: 2px dashed #ff9f68; /* dashed border gives playful empty look */
  border-radius: 20px;
  padding: 1rem;
  min-height: 300px;
  max-height: 400px;
  overflow-y: auto;
  background: #fffdfc; /* subtle off-white */
  box-shadow: inset 0 4px 8px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  background-image: url("data:image/svg+xml;utf8,<svg fill='rgba(0,0,0,0.05)' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M21 6h-18c-1.104 0-2 .896-2 2v8c0 1.104.896 2 2 2h3v4l4-4h11c1.104 0 2-.896 2-2v-8c0-1.104-.896-2-2-2z'/></svg>");
  background-repeat: no-repeat;
  background-position: center;
  background-size: 100px;
  box-shadow: inset 0 4px 8px rgba(0, 0, 0, 0.05);

  &:hover {
    border-color: #ff7a42; /* border glows on hover */
  }
  @media (max-width: 768px) {
    max-height: 350px;
    padding: 0.8rem;
  }
  @media (max-width: 480px) {
    max-height: 300px;
    padding: 0.6rem;
  }
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  color: #777;
  font-size: 1rem;
  text-align: center;
  font-style: italic;
  padding: 1rem;

  svg {
    width: 40px;
    height: 40px;
    margin-bottom: 0.5rem;
    opacity: 0.7;
  }
`;

const MessageBubble = styled.div`
  background: #ffe5d3;
  color: #333;
  padding: 0.6rem 1rem;
  border-radius: 15px;
  max-width: 70%;
  word-break: break-word;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.02);
  }

  @media (max-width: 768px) {
    padding: 0.5rem 0.8rem;
    max-width: 75%;
  }
  @media (max-width: 480px) {
    padding: 0.4rem 0.7rem;
    max-width: 80%;
    font-size: 0.9rem;
  }
`;

const Timestamp = styled.div`
  font-size: 0.7rem;
  color: #555;
  margin-top: 2px;
  text-align: ${(props) => (props.isOwn ? "right" : "left")};

  @media (max-width: 480px) {
    font-size: 0.65rem;
  }
`;

const ChatForm = styled.form`
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;

  @media (max-width: 480px) {
    flex-direction: column;
    gap: 0.4rem;
  }
`;

const ChatInput = styled.input`
  flex: 1;
  padding: 0.8rem 1rem;
  border-radius: 15px;
  border: 2px solid #dd511a;
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: #dc4204;
  }

  @media (max-width: 768px) {
    font-size: 0.95rem;
    padding: 0.7rem 0.9rem;
  }
  @media (max-width: 480px) {
    font-size: 0.9rem;
    padding: 0.6rem 0.8rem;
  }
`;

const ChatButton = styled.button`
  padding: 0.8rem 1.5rem;
  border-radius: 15px;
  border: none;
  background: #dd511a;
  color: #fff;
  cursor: pointer;
  font-weight: bold;
  transition: background 0.3s;

  &:hover {
    background: #dc4204;
  }
  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }

  @media (max-width: 768px) {
    padding: 0.7rem 1.2rem;
    font-size: 0.95rem;
  }
  @media (max-width: 480px) {
    width: 100%;
    padding: 0.6rem 1rem;
    font-size: 0.9rem;
  }
`;

const MessageItem = styled.div`
  display: flex;
  justify-content: ${(props) => (props.isOwn ? "flex-end" : "flex-start")};
  margin-bottom: 0.6rem;
`;

const BackText = styled.p`
  margin-top: 2rem;
  font-size: 1.05rem;
  font-weight: 600;
  color: #dd511a;
  cursor: pointer;
  text-decoration: underline;
  width: fit-content;
  transition: color 0.2s ease;
  &:hover {
    color: #dc4204;
  }
`;

const Chat = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  const { playerName, sessionPin } = location.state || {};

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [chatEnabled, setChatEnabled] = useState(true);
  const [timeLeft, setTimeLeft] = useState(0); // countdown in seconds
  const [endMessage, setEndMessage] = useState("");
  const messagesEndRef = useRef(null);

  // Guard: sessionPin is required
  useEffect(() => {
    if (!sessionPin || !playerName) {
      alert("Session PIN or Player Name missing!");
      navigate("/");
    }
  }, [sessionPin, playerName, navigate]);

  // ---- Timer persistence with Firestore ----
  useEffect(() => {
    if (!sessionPin) return;

    const sessionRef = doc(db, "battleSessions", sessionPin);

    const initTimer = async () => {
      const snap = await getDoc(sessionRef);
      let endTime;

      if (snap.exists() && snap.data().endTime) {
        endTime = snap.data().endTime;
      } else {
        endTime = Date.now() + 5 * 60 * 1000; // 5 min default
        await setDoc(sessionRef, { endTime }, { merge: true });
      }

      const secondsRemaining = Math.max(
        0,
        Math.floor((endTime - Date.now()) / 1000)
      );
      setTimeLeft(secondsRemaining);

      if (secondsRemaining === 0) {
        setChatEnabled(false);
        setEndMessage("Chat session has ended!");
      }
    };

    initTimer();
  }, [sessionPin]);

  // ---- Countdown ----
  useEffect(() => {
    if (!chatEnabled || timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setChatEnabled(false);
          setEndMessage("Chat session has ended!");
          setTimeout(() => setEndMessage(""), 5000);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [chatEnabled, timeLeft]);

  // ---- Real-time messages ----
  useEffect(() => {
    if (!sessionPin) return;

    const messagesRef = collection(
      db,
      "battleSessions",
      sessionPin,
      "messages"
    );
    const q = query(messagesRef, orderBy("timestamp", "asc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setMessages(msgs);
    });

    return () => unsubscribe();
  }, [sessionPin]);

  const messagesBoxRef = useRef(null);

  // ---- Auto-scroll inside message box ----
  useEffect(() => {
    if (messagesBoxRef.current) {
      messagesBoxRef.current.scrollTop = messagesBoxRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || !chatEnabled) return;

    const text = input; // store message temporarily
    setInput(""); // 🔥 clear immediately

    const messagesRef = collection(
      db,
      "battleSessions",
      sessionPin,
      "messages"
    );
    await addDoc(messagesRef, {
      text,
      sender: playerName,
      timestamp: serverTimestamp(),
    });
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return "";
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const formatCountdown = (seconds) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <PageWrapper>
      <ChatContainer>
        <ChatHeader style={{ marginTop: "3rem" }}>
          💬 Chat Room (PIN: {sessionPin})
        </ChatHeader>
        <Timer>Time Left: {formatCountdown(timeLeft)}</Timer>
        {endMessage && (
          <div
            style={{
              textAlign: "center",
              color: "#dc4204",
              margin: "1rem 0",
              fontWeight: "bold",
            }}
          >
            {endMessage}
          </div>
        )}

        <MessagesBox ref={messagesBoxRef}>
          {messages.length === 0 ? (
            <EmptyState>
              <MessageSquare />
              <span>No messages yet — start the conversation 👋</span>
            </EmptyState>
          ) : (
            messages.map((msg) => (
              <MessageItem key={msg.id} isOwn={msg.sender === playerName}>
                <MessageBubble isOwn={msg.sender === playerName}>
                  <strong>{msg.sender}:</strong> {msg.text}
                  <Timestamp isOwn={msg.sender === playerName}>
                    {formatTime(msg.timestamp)}
                  </Timestamp>
                </MessageBubble>
              </MessageItem>
            ))
          )}
        </MessagesBox>

        <ChatForm onSubmit={sendMessage}>
          <ChatInput
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={chatEnabled ? "Type a message..." : "Chat ended"}
            disabled={!chatEnabled}
          />
          <ChatButton type="submit" disabled={!chatEnabled}>
            Send
          </ChatButton>
        </ChatForm>

        <BackText onClick={() => navigate("/dashboard")}>
          ← Back to Dashboard
        </BackText>
      </ChatContainer>
    </PageWrapper>
  );
};

export default Chat;

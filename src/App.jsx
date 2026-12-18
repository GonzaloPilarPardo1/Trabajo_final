import "./App.css";
import "./styles/variables.css";
import ChatDetailScreen from "./Screens/ChatDetaildScreen/ChatDetaildScreen";
import LeftSideScreen from "./Screens/LeftSideScreen/LeftSideScreen";
import { Routes, Route } from "react-router";

export default function App() {
  return (
    <div className="main">
      <div className="main_left_side">
        <LeftSideScreen />
      </div>

      <div className="main_chat_detail">
        <Routes>
          <Route 
            path="/" 
            element={<ChatDetailScreen />} 
          />
          <Route 
            path="/:id" 
            element={<ChatDetailScreen />} 
          />
        </Routes>
      </div>
    </div>
  );
}
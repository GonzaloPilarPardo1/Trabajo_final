import "./App.css";
import './styles/variables.css';
import ChatDetailScreen from "./Screens/ChatDetaildScreen/ChatDetaildScreen";
import LeftSideScreen from "./Screens/LeftSideScreen/LeftSideScreen";

export default function App() {
  return (
    <div className="main">
      <div className="main_left_side">
        <LeftSideScreen/>
      </div>
      <div className="main_chat_detail">
        <ChatDetailScreen/>
      </div>
    </div>
  );
}


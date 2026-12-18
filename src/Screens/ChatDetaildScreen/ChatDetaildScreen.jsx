import { useParams } from "react-router";
import ChatDetaild from "../../Componets/chat_detail/ChatDetaild";
import Form_Send from "../../Componets/chat_detail/Form_Send";
import Profile from "../../Componets/chat_detail/Profile";
import './ChatDetaildScreen.css'


export default function ChatDetailScreen() {
  const {id}=useParams();
  if(id){
  return (
    <div className="chat_detail">
      <header className="chat_detail_profile">
        <Profile/>
      </header>
      <div className="chat_detail_chat">
        <ChatDetaild/>
      </div>
      <div className="chat_detail_form_container" >
        <Form_Send/>
      </div>
    </div>
  );
  }
  return(
    <h1>hola mundo</h1>
  )

}


/*


*/ 
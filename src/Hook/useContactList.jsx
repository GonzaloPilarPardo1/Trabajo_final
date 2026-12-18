import { contact_list } from "./contactData";
import { useNavigate, useLocation } from "react-router";
import { Pin } from "lucide-react";
import "./useContactList.css";



export default function ChatList() {
  const chats = [];
  const location = useLocation();
  const navigate = useNavigate();


  for (let contact of contact_list) {
    chats.push(
      <div
        className={`conversacion ${
          location.pathname === `/${contact.id_contact}`
            ? "conversacion_activa"
            : ""
        }`}
        key={contact.id_contact}
        onClick={() => navigate(`/${contact.id_contact}`)}
      >
        <div className="imagen">
          <img src={contact.url_profile} alt="imagen profile" />
        </div>

        <div className="mensaje">
          <h3>{contact.name}</h3>
          <p className="last_message_content">{contact.last_message_content}</p>
        </div>

        <div className="notificacion">
          <p className="last_message_time">{contact.last_message_time}</p>

          <div className="icons">
            {contact.unread_messages > 0 && (
              <span className="unread_messages">{contact.unread_messages}</span>
            )}

            {contact.is_pinned && (
              <span className="pin">
                <Pin size={16} />
              </span>
            )}
          </div>
        </div>
      </div>,
    );
  }

  return <>{chats}</>;
}

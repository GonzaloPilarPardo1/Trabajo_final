import { useParams } from "react-router";
import { contact_list } from "../../Hook/contactData";
import "./Profile.css";

export default function Profile() {
  const {id}=useParams();

  for (const contact of contact_list) {
    if (contact.id_contact === Number(id)) {
      return (
        <div className="Profile">
          <div className="Profile_informacio">
            <div className="Profile_img">
              <img src={contact.url_profile} alt={contact.name} />
            </div>
            <div className="Profile_name">
              <h2>{contact.name}</h2>
              <h4>ultima conexcion {contact.last_message_time}</h4>
            </div>
          </div>
          <div className="Profile_iconos">
            <i class="bi bi-camera-video"></i>
            <i class="bi bi-telephone"></i>
            <i class="bi bi-search"></i>
            <i class="bi bi-three-dots-vertical"></i>
          </div>
        </div>
      );
    }
  }

  return null;
}

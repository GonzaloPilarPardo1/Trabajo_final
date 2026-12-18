import { useParams } from "react-router";
import { contact_list } from "../../Hook/contactData";
import "./ChatDetaild.css";

export default function ChatDetaild() {

    const { id } = useParams();

    const contact = contact_list.find(
        contact => contact.id_contact === Number(id)
    );

    if (!contact || !contact.chat) {
        return <div className="chat_detaild"></div>;
    }

    return (
        <div className="chat_detaild">

            {contact.chat.map((mensaje) => (

                <div
                    key={mensaje.orden}
                    className={`mensaje_chat ${mensaje.propio ? "mensaje_propio" : "mensaje_recibido"}`}
                >
                    <p>{mensaje.mensaje}</p>
                    <span>{mensaje.hora}</span>
                </div>

            ))}

        </div>
    );
}
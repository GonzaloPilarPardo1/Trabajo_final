import './ContactOptionWhasapp.css'
import { Pin } from 'lucide-react'

export default function ContactOptionWhatsapp(props) {
    
    let pin=null
    if(props.is_pinned){
        pin=<Pin size={16} color="#667781"/>
    }

    let unread_messages=null
    if(props.unread_messages>0){
        unread_messages=props.unread_messages
    }

    return (
        <div className='conversacion'>
            <div className='imagen'>
                <img src={props.url_profile} alt="imagen profile" />                
            </div>

            <div className='mensaje'>
                <h3>{props.name}</h3>
                <p className='last_message_content'>{props.last_message_content}</p>
            </div>
            
            <div className='notificacion'>
                <p className='last_message_time'>{props.last_message_time}</p>
                <div className='icons'>
                    {unread_messages !== null && (<span className='unread_messages'>{unread_messages}</span>)}
                    <span className='pin'>{pin}</span>                    
                </div>
            </div>
        </div>
    )
}


/*

export default function ProductCard(props) {

    console.log("Props:", props)

    let descuento_JSX = null

    if (props.descuento) {
        descuento_JSX = <span>{props.descuento}% OFF</span>
    }

    let esPremiumLeyenda_JSX = null
    let classNameTarjeta = 'tarjeta-producto'

    if (props.esPremium) {
        esPremiumLeyenda_JSX = <span>Solo para plan pro</span>
        classNameTarjeta = classNameTarjeta + ' ' + 'tarjeta-producto--premium'
    }
    else {
        esPremiumLeyenda_JSX = <span>Apto para todos los planes</span>
    }

    let is_pinned = false
    let unread_messages = 0

    return (
        <div className={classNameTarjeta}>
            <h2>{props.title}</h2>
            <p>{props.description}</p>
            <span>Precio: ${props.price} ARS</span> {descuento_JSX}
            <br />
            {esPremiumLeyenda_JSX}
            <button>Comprar</button>


            { {<span>{is_pinned ? '📌' : ''}</span>  } }
            {is_pinned && <span>📌</span>}
            {
                unread_messages > 0 && <span>{unread_messages} Mensajes</span>
            }


        </div>
    )
}
*/
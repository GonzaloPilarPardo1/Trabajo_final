import React from 'react'
import './index.css'
import ProductCard from './Components/ProductCard/ProductCard'
import ContactOptionWhatsapp from './Components/ContactOptionWhatsapp/ContactOptionWhatsapp'

export default function App() {
  return (
    <div>
    <ContactOptionWhatsapp
    url_profile={'https://i.pinimg.com/474x/29/23/0c/29230c7a39f2b78fe555e5bf3f39e156.jpg'}
    name={'Batman'}
    last_message_time={'12:47'}
    last_message_content={'Se me rompio la BATIdora'}
    unread_messages={0}
    is_pinned={true}
    />

    <ContactOptionWhatsapp
    url_profile={'https://i.pinimg.com/474x/d7/e1/2f/d7e12f36b41e12ce2870927fee00d3b5.jpg'}
    name={'Batichica'}
    last_message_time={'jueves'}
    last_message_content={'jajaja'}
    unread_messages={5}
    is_pinned={true}
    />
    
    <ContactOptionWhatsapp
    url_profile={'https://i.pinimg.com/474x/8d/83/62/8d83627f930a79e2df8b8556487c5b67.jpg'}
    name={'Harley Quinn'}
    last_message_time={'08:27'}
    last_message_content={'Los espero en Arkhan'}
    unread_messages={2}
    is_pinned={false}
    />
    
    <ContactOptionWhatsapp
    url_profile={'https://i.pinimg.com/474x/3c/a1/74/3ca1747e0a6d88162b1998c052da9309.jpg'}
    name={'Gatubela'}
    last_message_time={'10:30'}
    last_message_content={'Yendo... grrr'}
    unread_messages={0}
    is_pinned={false}
    />
    
    <ContactOptionWhatsapp
    url_profile={'https://i.pinimg.com/474x/9e/f3/9f/9ef39f299cb8d147529bb2e51bddb3ca.jpg'}
    name={'Jocker'}
    last_message_time={'08:27'}
    last_message_content={'Llevo unas birritas'}
    unread_messages={0}
    is_pinned={false}
    />
    
    </div>
  )
}



/* 

Crear el componente ContactOptionWhatsapp 
  props: 
    url_profile: string
    name: string
    last_message_time: string
    is_pinned: boolean
    unread_messages: number
    last_message_content: string

Ejemplo de uso:
en el <App/>
  <ContactOptionWhatsapp 
    url_profile={'https://mdbcdn.b-cdn.net/img/new/avatars/2.webp'}
    name={'Jonh Smith'}
    last_message_time={'08:27'}
    last_message_content={"testing"}
    unread_messages={5}
    is_pinned={true}
  />

Tener en cuenta que tanto el is_pinned como el unread_messages van a tener renderizado condicional, es decir, si estan/tienen un valor deberian mostrarse sino, no mostrarse.
El estatus del mensaje (enviando, enviado, recibido, leido) NO hace falta
NO es necesario aplicar estilos, solo estructura HTML


Seguir la referencia de ./ContactOptionWhatsapp.png


*/

import "./Form_Send.css";

export default function Form_Send() {
  return (
      <form className="chat_detail_form_send">
        <div className='form_send_adjuntar'><i class="bi bi-paperclip"></i></div>
        <div className='form_send_emoji'><i class="bi bi-emoji-smile"></i></div>
        <div className='form_send_input_text_conteiner'>
        <input className='form_send_input_text' type="text" placeholder="Escribe un mensaje" />
        <div className="microfono"><i class="bi bi-mic"></i></div>
        </div>
        <button className='form_send_btn_send' type='submit'><i class="bi bi-arrow-right-circle-fill"></i></button>
        
            
      </form>
  )
}

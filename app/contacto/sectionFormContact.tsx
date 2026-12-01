// Import CSS
import sectFormStyles from './sectionFormContact.module.css'

export default function SectionFormContact() {
    return (
     
        <div className={sectFormStyles.contentAllFormContact}>

            <div className={sectFormStyles.contentFormContact}>

                <div className={sectFormStyles.boxTitleFormContact}>
                    <h2>REGISTRATE COMO CLIENTE</h2>
                    <p>Escríbenos tus datos y uno de nuestros asesores se 
                        comunicará con usted en pocos minutos.</p>
                </div>

                <form className={sectFormStyles.formContact}>

                    <input className={`${sectFormStyles.inputFormContact} ${sectFormStyles.inputName}`} type="text" placeholder='Nombre y Apellido:' />
                    <input className={`${sectFormStyles.inputFormContact} ${sectFormStyles.inputCompany}`} type="text" placeholder='Nombre de su empresa / negocio:' />
                    <input className={`${sectFormStyles.inputFormContact} ${sectFormStyles.inputEmail}`} type="email" placeholder='Email:' />
                    <input className={`${sectFormStyles.inputFormContact} ${sectFormStyles.inputPhone}`} type="tel" placeholder='Telf: Fijo / Móvil:' />
                    <button className={sectFormStyles.buttonFormContact} type='submit'>Enviar</button>

                </form>

            </div>
            
        </div>
    
    
    )
}
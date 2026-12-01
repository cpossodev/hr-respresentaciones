
// Import CSS
import sectPortContact from './sectionPortadaContact.module.css'


export default function SectionPortadaContact() {
    return(
        
        <div className={sectPortContact.allContentBannerContact}>

            <div className={sectPortContact.boxBannerSloganContact}>

                <p className={sectPortContact.textContactanos}>
                    CONTÁCTANOS
                </p>

                <p className={sectPortContact.textTitleHorario}>
                    Horario de Atención:
                </p>

                <p className={sectPortContact.textHorario}>
                    Lunes a viernes, de 8h30 a 17h00
                </p>

            </div>

        </div>


    );
}
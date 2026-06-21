import Imagen from "../asset/various-pills-hand-removebg-preview.png"
import { Icon_Shield,Icon_LocationPin,Icon_Cloud } from "../components/icons";

const sizeIcon = 20
const colorICon = "#FEFEFF"

export default function Presentacion() {

    return (
        <>
            <div>
                <h1>productos médicos</h1>
                <span>Conecta directamente con proveedores verificados en tu zona. Encuentra equipos, insumos y dispositivos médicos de forma rápida y segura.
                </span>
                <div>
                    <div className="div_icons">
                        <div className="icon">
                            <Icon_Shield size={sizeIcon} color={colorICon} />
                        </div>
                        <span>Proveedores verificados</span>
                    </div>
                    <div className="div_icons">
                        <div className="icon">
                            <Icon_LocationPin size={sizeIcon} color={colorICon} />
                        </div>
                        <span>Cerca de ti</span>
                    </div>
                    <div className="div_icons">
                        <div className="icon">
                            <Icon_Cloud size={sizeIcon} color={colorICon} />
                        </div>
                        <span>Contacto directo</span>
                    </div>
                </div>
            </div>

            <img src={Imagen} alt="various-pills-hand-removebg-preview.png"  />
        </>
    )
}


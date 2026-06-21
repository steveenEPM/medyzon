import type { ComponentType } from "react"
import { Icon_Cloud, Icon_LocationPin, Icon_Shield } from "../components/icons"
import Imagen from "../asset/imagen2.jpg"

export default function Container2() {


    return (
        <>
            <div
                style={{
                    position: "relative", zIndex: 2, height: "100%",
                    background: `linear-gradient(90deg,${colorBgd}  0%, ${colorBgd} 50%, rgba(30, 28, 28, 0.7) 75%, rgba(255,255,255,0) 100%)`
                }}
                className="cntd"
            >
                <Component Icon={Icon_Shield} content="Proveedores verificados" />
                <Component Icon={Icon_LocationPin} content="Cerca de ti" />
                <Component Icon={Icon_Cloud} content="Contacto directo" />
            </div>
            <img src={Imagen} alt={Imagen} style={{
                height: 700, width: "100vw", position: "absolute",
                top: -250, left: 0, transform: "scaleX(-1)"
            }} />
        </>
    )
}


const colorBgd: string = "rgb(21, 36, 59)"

const Component = ({ Icon, content }: { Icon: ComponentType<{ size: number, color: string }>, content: string }) => (
    <div className="flex-row" style={{ alignItems: "center", width: "50%", gap: 20 }}>
        <div className="center_div" style={{ backgroundColor: "#FFFFFF", width: 40, height: 40, borderRadius: 90 }} >
            <Icon size={30} color={colorBgd} />
        </div>

        <span style={{ color: "#FFFFFF", fontWeight: 700, fontSize: 18 }}>{content}</span>
    </div>
)


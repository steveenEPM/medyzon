import type { ComponentType } from "react";

import { Icon_Task } from "../components/icons2";
import { Icon_EyeOff, Icon_Tag } from "../components/icons3";
import type { MedicalProduct } from "../data/product";

export default function Container3({ data, onClick }: { data: MedicalProduct, onClick: () => void }) {

    let { commercial_name, category, description, presentation, precio, image_url } = data
    const animationDelay: string = "0.5s"
    return (
        <>
            <img className="fade-in" src={image_url} alt={image_url} style={{
                width: "100%", height: 250, borderRadius: 10, animationDelay
            }} />
            <div style={{ marginBottom: 10 }}>
                <h2 className="fade-in">{commercial_name}</h2>
                <div className="fade-in" style={{ marginBottom: 10 }}>
                    <DivTitle title="descripcion" Icon={Icon_Task} />
                    <span>{description}</span>
                </div>
                <div className="flex-row fade-in" style={{ marginBottom: 10, alignItems: "center" }}>
                    <DivTitle title={category} Icon={Icon_Tag} />
                </div>
                <div className="flex-row fade-in" style={{ marginBottom: 10, alignItems: "center" }}>
                    <DivTitle title="precio" />
                    <span>{precio}</span>
                </div>
                <div className="flex-row fade-in" style={{ alignItems: "center" }}>
                    <DivTitle title="presentation" />
                    <span>{presentation}</span>
                </div>
            </div>
            <button className="flex-row center_div"
                onClick={onClick}
                style={{ width: "100%", padding: 6, backgroundColor: "#4c90fc", borderStyle: "none", color: "white", fontSize: 16, borderRadius: 10 }}
            >
                <Icon_EyeOff />
                Ocultar
            </button>
        </>
    )
}


const DivTitle = ({ Icon, title }: { Icon?: ComponentType<{ size: number, color: string }>, title: string }) => (
    <div className="flex-row" style={{ alignItems: "center" }}>
        {
            Icon && <Icon size={20} color="#737373" />
        }
        <h3 style={{ textTransform: "capitalize" }}>{title}</h3>
    </div>
)
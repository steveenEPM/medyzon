import type { ComponentType } from "react";
import { Icon_CheckCircle, Icon_Inbox, Icon_Location, Icon_Shield } from "../components/icons2";
import type { MedicalProduct } from "../data/product";
import {  Icon_Manufacture } from "../components/icons";

export default function Container2({ data }: { data: MedicalProduct }) {



    return (
        <>
            <div className="ctnrs ctnr1">
                <Ctnr1 data={data} />
            </div>
            <div className="ctnrs ctnr2">
                <Ctnr2 data={data} />
            </div>
        </>
    )
}


function Ctnr1({ data }: { data: MedicalProduct }) {

    const { intended_use, presentation, sale_condition } = data

    return (
        <>
            <div className="flex-row" style={{ alignItems: "center" }}>
                <Icon_Inbox color="#2563EB" />
                <h2>Información del producto</h2>
            </div>
            <Element title="Uso previsto" content={intended_use} />
            <Element title="Presentación" content={presentation} />
            <Element title="Condición de venta" content={sale_condition} Icon={Icon_CheckCircle} />
        </>
    )

}

function Ctnr2({ data }: { data: MedicalProduct }) {

    const { sanitary_registry, authorization_country } = data

    return (
        <>
            <div className="flex-row" style={{ alignItems: "center", }}>
                <Icon_Shield color="#059669" />
                <h2>Estado legal y regulatorio</h2>
            </div>
            <Element title="Registro sanitario" content={sanitary_registry} Icon={Icon_Manufacture} />
            <Element title="País de autorización" content={authorization_country} Icon={Icon_Location} />
        </>
    )

}

const Element = ({ title, content, Icon }: { title: string, content: string, Icon?: ComponentType<{ size: number, color: string }> }) => (
    <div style={{marginBottom:4}}>
        <h4 >{title}</h4>
        <div className="flex-row" style={{ alignItems: "center" }}>
            {
                Icon && <Icon size={20} color="#737373" />
            }
            <span>{content}</span>
        </div>
    </div>

)
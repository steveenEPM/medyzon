import { useNavigate } from "react-router-dom"
import { Icon_LocationPin } from "../components/icons"
import { Icon_Factory, Icon_Tag } from "../components/icons3"
import type { MedicalProduct } from "../data/product"
import { showToast } from "../components/toast"
import { useState } from "react"


export default function Container1({ data }: Props) {

    return (
        <>
            <div className="ctnrs ctnr1 flex-column">
                <Ctnr1 data={data} />
            </div>
            <div className="ctnrs ctnr2 flex-column">
                <Ctnr2 data={data} />
            </div>

        </>
    )
}

interface Props {
    data: MedicalProduct
}


const keyIndex: Record<string, {
    colorIcon: string,
    clrBackgroud: string,
    index: number
}> = {
    equipos: {
        colorIcon: "#2563EB",
        clrBackgroud: "#d1e0ff",
        index: 1

    },
    insumos: {
        colorIcon: "#059669",
        clrBackgroud: "#c9f8d7",
        index: 2

    },
    otc: {
        colorIcon: "#D97706",
        clrBackgroud: "#fff5cb",
        index: 3

    },
    dispositivos: {
        colorIcon: "#7C3AED",
        clrBackgroud: "#d8d1f9",
        index: 4

    }
}



function Ctnr1({ data }: Props) {

    const { commercial_name, category, image_url } = data
    const { colorIcon, clrBackgroud, index } = keyIndex[category]
    const navigation = useNavigate()

    return (
        <>
            <h2 >{commercial_name}</h2>

            <button
                className="flex-row center-div"
                style={{ backgroundColor: colorIcon, padding: "6px 10px", alignSelf: "flex-start", borderRadius: 10, borderStyle: "none" }}
                onClick={() => navigation('/catalogo', {
                    state: {
                        catalog: index
                    }
                })}
            >
                <Icon_Tag color={clrBackgroud} size={20} />
                <span style={{ fontSize: 13, fontWeight: "600", color: clrBackgroud, textTransform: "capitalize" }}>{category}</span>
            </button>

            <img src={image_url} alt={image_url} style={{
                width: "60vw", height: "70vh", borderRadius: 8
            }} />
        </>
    )
}

function Ctnr2({ data }: Props) {

    const { precio, available_today, zone, city, manufacturer, description, commercial_name, caracteristicas } = data
    const [stateCant, setStateCant] = useState<number>(1)

    const onClick = () => {
        showToast(`${commercial_name} agregado al carrito`, "success");
    }


    return (
        <>
            <div className="flex-row" style={{ alignItems: "center" }}>
                <h4>Precio</h4>
                <h2 style={{ fontSize: 30 }}>${precio} COL</h2>
            </div>
            <span>Disponible {available_today ? "Si" : "No"}</span>
            <div className="flex-row" style={{ alignItems: "center" }}>
                <Icon_Factory size={24} color="#737373" />
                <span className="text_muted" style={{ fontWeight: "600" }}>{manufacturer}</span>
            </div>
            <div className="flex-row"
                style={{
                    borderRadius: 10, borderStyle: "none", backgroundColor: "#d6d5d5", padding: "12px 16px", alignItems: "center"
                }}
            >
                <div className="center_div" style={{ backgroundColor: "white", height: 30, width: 30, borderRadius: 10 }}>
                    <Icon_LocationPin size={20} color="#3B82F6" />
                </div>
                <span>{zone}, {city}</span>
            </div>


            <button className="flex-row submit"
                onClick={onClick}
                style={{
                    alignItems: "center", borderRadius: 6, borderStyle: "none", fontSize: 16, fontWeight: "700",

                }}
            >

                <span>Comprar</span>
            </button>
            <div>
                <h3>Cantidad</h3>
                <div className="flex-row" style={{ alignItems: "center" }}>
                    <button className="center_div btn-cant"
                        disabled={stateCant === 1 ? true : false}
                        onClick={() => {
                            let cant = stateCant - 1
                            if (cant < 1) return setStateCant(1)
                            else setStateCant(cant)
                        }}
                    >
                        -
                    </button>
                    <span>{stateCant}</span>
                    <button className="center_div btn-cant"
                        disabled={stateCant > 20 ? true : false}
                        onClick={() => {
                            let cant = stateCant + 1
                            setStateCant(cant)
                        }}
                    >
                        +
                    </button>
                </div>
            </div>
            <div className="flex-column" style={{ gap: 4 }}>
                <h2>Descripcion</h2>
                <span>{description}</span>
            </div>

            <div className="flex-column" style={{ gap: 4 }}>
                <h2>Caracteristica</h2>
                <div className="flex-row" style={{ alignItems: "center", flexWrap: "wrap" }}>
                    {
                        caracteristicas.map((key, index) =>
                            <div className="flex-row" key={index} style={{ alignItems: "center", gap: 4 }}>
                                <div style={{ width: 8, height: 8, backgroundColor: "black", borderRadius: 180 }} />
                                <span>{key}</span>
                            </div>
                        )
                    }
                </div>
            </div>

        </>
    )
}





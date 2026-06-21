import { useState } from "react";

import { BtnVerDtls } from "../components/button1";
import { BtnSend } from "../components/button2";
import { Icon_ArrowRight } from "../components/icons";
import type { MedicalProduct } from "../data/product"
import { truncarTxt } from "../utils/string";
import { useNavigate } from "react-router-dom";
import { showToast } from "../components/toast";


export default function Container4({ data }: {
    data: MedicalProduct[]
}) {

    const [focus, setFocus] = useState<boolean>(false)
    const navigation = useNavigate()

    return (
        <>
            <button
                className="flex-row btn-h2"
                style={{ alignItems: "center", marginBottom: 10, backgroundColor: "transparent", borderStyle: "none" }}
                onMouseEnter={() => setFocus(true)}
                onMouseLeave={() => setFocus(false)}
            >
                <h2 onClick={() => navigation('/catalogo')}>Disponibles</h2>
                <div style={{ height: "100%" }} className={`center_div ${focus ? "animate-infinite fade-out-right" : ""}`}>
                    <Icon_ArrowRight size={20} color={focus ? "#2563EB" : "#171717"} />
                </div>
            </button>
            <div className="flex-row" style={{ gap: 20 }}>
                {
                    data.map((value, index) =>
                        <div key={index}>
                            <CatalogItem data={value} />
                        </div>
                    )
                }
            </div>
        </>
    )

}

type PropItem = {
    data: MedicalProduct
}

export function CatalogItem({ data }: PropItem) {
    return (
        <div className="catalog items">
            <ItemCtnr1 data={data} />
            <ItemCtnr2 data={data} />
        </div>
    )
}

const ItemCtnr1 = ({ data }: PropItem) => {

    const { commercial_name, is_new, image_url, available_today, category } = data


    return (
        <div className="flex-row" style={{ alignItems: "center" }}>
            <img src={image_url} alt={image_url} style={{
                width: 70, height: 80, minWidth: 70
            }} />
            <div>
                <div className="flex-row" style={{ height: 40 }}>

                    {
                        is_new &&
                        <span className="is_new">{is_new}</span>
                    }
                    {
                        available_today &&
                        <span className="available">{available_today}</span>
                    }

                </div>
                <h3>{truncarTxt(commercial_name)}</h3>
                <span>{category}</span>
            </div>
        </div>
    )
}

const ItemCtnr2 = ({ data }: PropItem) => {
    const { city, zone, precio, id,commercial_name } = data
    const navigate = useNavigate()

    const onClick2 = () => {
        showToast(`${commercial_name} agregado al carrito`, "success");
    }


    return (
        <div className="flex-column">
            <div className="flex-row" style={{ justifyContent: "space-between" }}>
                <span>{zone},{city}</span>
                <span style={{ fontWeight: "700",fontSize:16 }}>$ {precio}</span>
            </div>
            <div className="flex-row" style={{
                justifyContent: "space-between", alignItems: "center",
                overflow: "hidden"
            }}>
                <BtnVerDtls onClick={() => navigate(`/detalle/${id}`)} />
                <BtnSend onClick={onClick2}/>
            </div>

        </div>
    )
}

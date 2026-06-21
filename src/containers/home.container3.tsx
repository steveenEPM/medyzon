import { useNavigate } from "react-router-dom"
import { Icon_ArrowRight, Icon_Clock, Icon_CommentDots } from "../components/icons"
import type { MedicalProduct } from "../data/product"

import "../styles/catalogIItem.css"

type Props = {
    data: MedicalProduct[]
}

const sizeIcon: number = 30

export default function Products({ data }: Props) {

    return (
        <>
            <div className="sections" id="sections1">
                <div >
                    <div className="section" id="section1" style={{
                        display: "flex",
                        flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 8
                    }}>
                        <div className="div_icon">
                            <Icon_Clock size={sizeIcon} color={"white"} />
                        </div>
                        <h2>Disponibles</h2>
                    </div>
                    <span style={{ fontSize: 16 }}>Listos para entrega inmediata en tu área</span>
                </div>

                <a className="section" id="section2" style={{ display: "flex", flexDirection: "row", alignItems: "center", color: "#0062ff" }}>
                    Ver todos
                    <Icon_ArrowRight size={20} color="#0062ff" />
                </a>
            </div>

            <div className="sections" id="sections2">
                {
                    data.map((value, index) =>
                        <div className="catalog" key={index}><CatalogItem data={value} /></div>
                    )
                }
            </div>
        </>
    )
}

export const CatalogItem = ({ data }: { data: MedicalProduct }) => {

    const { commercial_name, category, city, zone, is_new, image_url, available_today,id } = data
    const navigation = useNavigate()

    return (
        <>
            <div id="section1">
                <div>
                    {
                        is_new && <span>Es nuevo</span>
                    }
                    {
                        available_today && <span>Disponible hoy</span>
                    }
                </div>
                <div>
                    <img src={image_url} alt={image_url} />
                </div>

            </div>

            <div id="section2">
                <span className={`category ${category}`}>
                    {category}
                </span>
                <h4>{commercial_name}</h4>
                <div style={{ display: "flex", flexDirection: "row", gap: 4, alignSelf: "flex-start", alignItems: "center" }}>
                    <span style={{ fontWeight: "400", fontSize: 14 }}>{city},</span>
                    <span style={{ fontWeight: "400", fontSize: 14 }}>{zone}</span>
                </div>

                <div className="actions">
                    <button onClick={()=>navigation(`/detalle/${id}`)}>Ver detalle</button>
                    <button>
                        <Icon_CommentDots size={20} color="#FEFEFF" />
                    </button>
                </div>
            </div>
        </>
    )
}
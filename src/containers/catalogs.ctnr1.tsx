import { useNavigate } from "react-router-dom"
import { Icon_ArrowLeft } from "../components/icons"

export default function Container1({ cant }: { cant: number }) {

    const navigation = useNavigate()

    return (
        <>
            <button className="center_div" onClick={()=>navigation(-1)}
                style={{ borderStyle: "none", width: 40, height: 40, }}
            >
                <Icon_ArrowLeft size={20} />
            </button>
            <div>
                <h2>Catalogo</h2>
                <span>{cant} productos</span>
            </div>
        </>
    )
}
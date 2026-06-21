import { useNavigate } from "react-router-dom"
import { Icon_ArrowLeft } from "./icons"

const color: string = "#0062ff"

export const GoBack = () => {
    
    const navigation = useNavigate()
    
    return (
        <a style={{ display: "flex", flexDirection: "row", alignItems: "center", fontSize: 16, gap: 6, color: color }} onClick={()=>navigation(-1)}>
            <Icon_ArrowLeft size={20} color={color} />
            Atrás
        </a>
    )
}
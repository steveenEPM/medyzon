import { Icon_Search } from "./icons2"
import { useState } from "react"

export const Search = () => {

    const [focus, setFocus] = useState<boolean>(false)

    return (

        <div className={`search_container ${focus ? "active" : ""}`}>
            <Icon_Search size={20} color="#67777E" />
            <input type="text" name="" id="" placeholder="Buscar medicamentos, equipos, insumos..."
                onFocus={() => setFocus(true)}
                onBlur={() => setFocus(false)}
            />
        </div>
    )
}
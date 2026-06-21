import { Icon_Shield } from "../components/icons2"
import { Icon_ShoppingCart } from "../components/icons3"


export default function Container1() {

    const sizeIcon: number = 40
    const colors: string = "#171717"

    return (
        <>
            <h1>Descubre productos médicos disponibles cerca de ti</h1>
            <div>
                <div className="content">
                    <Icon_Shield size={sizeIcon} color={colors} />
                    <span style={{ color: colors }}>Encuentra proveedores locales.</span>
                </div>
                <div className="content" style={{ backgroundColor: "#2563EB" }}>
                    <Icon_ShoppingCart size={sizeIcon} color="#FEFEFF" />
                    <span className="text_pop">Compra insumos seguros.</span>
                </div>
            </div>
        </>
    )
}


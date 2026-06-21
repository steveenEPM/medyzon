import { Icon_ArchiveBox, Icon_Chip, Icon_HandHolding, Icon_Water } from "../components/icons";


const sizeIcon: number = 48
const colorIcon: string = "#FEFEFF"

export default function Categorias() {

    return (
        <>
            <h2>Explorar por categoría</h2>
            <span style={{marginBottom:20}}>Encuentra productos médicos por tipo</span>

            <div className="categoria_items">
                <button className="cate_items">
                    <div>
                        <Icon_Water size={sizeIcon} color={colorIcon} />
                    </div>
                    <span>Equipos</span>
                </button>
                <button className="cate_items">
                    <div>
                        <Icon_ArchiveBox size={sizeIcon} color={colorIcon} />
                    </div>
                    <span>Insumos</span>
                </button>
                <button className="cate_items">
                    <div>
                        <Icon_HandHolding size={sizeIcon} color={colorIcon} />
                    </div>
                    <span>Otc</span>
                </button>
                <button className="cate_items">
                    <div>
                        <Icon_Chip size={sizeIcon} color={colorIcon} />
                    </div>
                    <span>Dispositivos</span>
                </button>
            </div>
        </>
    )
}
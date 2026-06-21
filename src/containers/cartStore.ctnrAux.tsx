import { Icon_ShoppingCart } from "../components/icons3"

export default function Container3({ price }: {
    price: number,
 
}) {

    return (
        <>
            <div>
                <h2>Resumen de compra</h2>
                <Componet title="Tipo de entrega:" content={"Entrega a domicilio (2 a 4 días)."} />
                <Componet title="Costo de envío:" content={"$0 (Gratis) "} />
                <Componet title="Total a pagar:" content={price} />
            </div>
            <button>
                <Icon_ShoppingCart/>
                <span>comprar</span>
            </button>
        </>
    )
}

const Componet = ({ title, content }: { title: string, content: any }) => (
    <div>
        <span>{title}</span>
        <span>{content}</span>
    </div>
)
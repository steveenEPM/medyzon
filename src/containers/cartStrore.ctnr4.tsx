import { useState } from "react";
import { Icon_ShoppingCart } from "../components/icons3";
import type { ElementArr } from "../data/myCart";
import { ejecutarPasarelaPago } from "../components/toast";

export default function Container4({ element }: {
    element: ElementArr[],
}) {


    const [sttVisible, setSttVisisble] = useState<boolean>(false)
    const envio: number = 10000

    const totalSum = element.reduce((accumulator, item) => {
        // Aseguramos que 'price' sea un número por si viene como string
        let { cant, price } = item

        if (price) {
            return accumulator + (price * cant)
        }

        return accumulator + 0;
    }, 0);


    return (
        <>
            <div>
                <div>
                    <h2 style={{ fontWeight: "500" }}>Total a pagar: <strong style={{ fontSize: 24 }}>${totalSum + envio}</strong></h2>
                    <a onClick={() => setSttVisisble(!sttVisible)}>
                        {sttVisible ? "Ocultar detalles" : "Ver detalles"}
                    </a>
                </div>
                <div className={`flex-row ${sttVisible ? "" : "hidden"}`}>
                    <Item title="N° de productos" numero={element.length} />
                    <Item title="Subtotal" numero={totalSum} />
                    <Item title="Costo de envío" numero={1000} />
                </div>
            </div>
            <button className="flex-row center_div"
                onClick={() => ejecutarPasarelaPago()}
                style={{
                    padding: "12px 16px", height: 40, backgroundColor: "#3B82F6", borderStyle: "none", borderRadius: 6, color: "#FAFAFA",
                    alignItems: "center", fontWeight: "800"

                }}
            >
                <Icon_ShoppingCart color="#FAFAFA" size={24} />
                Comprar Carrito
            </button>
        </>
    )
}

// Fuera del componente principal o en Item.tsx
const Item = ({ title, numero }: { title: string; numero: number }) => (
    <span className="flex-row" style={{ alignItems: "center", opacity: 0.8 }}>
        {title}
        <strong>{numero}</strong>
    </span>
);
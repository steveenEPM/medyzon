import {  useState } from "react";
import type { ElementArr } from "../data/myCart";
import type CartStore from "../data/myCart";
import { medicalProducts, type MedicalProduct } from "../data/product";
import { useCart } from "../context/cartStore";
import { showToast } from "../components/toast";

interface Props {
    data: CartStore
}

export default function Container1({ data }: Props) {


    return (
        <>
            <CtnrCartStore data={data} />
        </>
    )
}




export function CtnrCartStore({ data }: Props) {

    let { element, id_cart, estado, fecha } = data

    const [filterData, setFilterData] = useState<ElementArr[]>(element)
    const { setPrdt } = useCart()

    const deleteItem = (itemId: string) => {
        let aux: ElementArr[] = filterData.filter(e => e.id !== itemId)
        setFilterData(aux)
        setPrdt(aux)
    }

    return (
        <div>
            <div className="flex-row" style={{ width: "100%", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                    <h2>Carrito IDE: {id_cart}</h2>
                    {
                        fecha && <span style={{ opacity: 0.7 }}>{fecha}</span>
                    }
                </div>
                <strong style={{ textTransform: "capitalize" }}>
                    {estado}
                </strong>
            </div>

            <table className="flex-columns table">
                <thead>
                    <tr>
                        <th>producto</th>
                        <th>precio</th>
                        <th>cantidad</th>
                        <th>total</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {filterData && filterData.map((key, index) => (
                        <tr key={index}>
                            <ItemsComponent data={key} onClickDelete={deleteItem} />
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};



function ItemsComponent({ data, onClickDelete }: { data: ElementArr, onClickDelete?: (id: string) => void }) {

    const { id: itemId, cant } = data;

    let filterData: MedicalProduct = medicalProducts.find(e => e.id === itemId) || medicalProducts[0]

    let { commercial_name, precio, category, id } = filterData

    const { onClickInfo } = useCart();

    const onClick1 = () => {
        if (onClickDelete) {
            onClickDelete(itemId)
        }
        showToast(`${commercial_name} eliminado`,"success")
    }

    return (
        <>
            <td className="flex-column" style={{ gap: 2 }}>
                <strong>{commercial_name}</strong>
                <span style={{ textTransform: "capitalize" }}>{category}</span>
            </td>
            <td style={{ textAlign: "center" }}>{precio}</td>
            <td style={{ textAlign: "center" }}>{cant}</td>
            <td style={{ textAlign: "center" }}>{precio * cant}</td>
            <td >
                <div className="flex-row" style={{ width: "100%", justifyContent: "flex-end" }}>
                    <button className="btn-delete btns"
                        onClick={onClick1}
                        style={{ backgroundColor: "#e99191", color: "white" }}
                    >
                        eliminar
                    </button>
                    <button className="btn-info btns" style={{}} onClick={() => onClickInfo(id)}>
                        informacion
                    </button>
                </div>
            </td>
        </>
    )
}
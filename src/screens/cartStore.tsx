import { useState } from "react"
import Container1 from "../containers/cartStrore.ctnr1"
import Container2 from "../containers/cartStrore.ctnr2"
import { myCartStore as data, arrayCartStore, type ElementArr, myCartStore } from "../data/myCart"

import { CartProvider } from "../context/cartStore"
import Container3 from "../containers/cartStrore.ctnr3"
import { medicalProducts } from "../data/product"
import type { MedicalProduct } from "../data/product"
import Container4 from "../containers/cartStrore.ctnr4"
import BarrTopNav from "../containers/navBar"

export default function ScreenCartStore() {


    const [visible, setVisible] = useState<boolean>(false)
    const [info, setInfo] = useState<MedicalProduct>(medicalProducts[0])

    const [statePrdt, setPrdt] = useState<ElementArr[]>(myCartStore.element)


    const onClickInfo = (e: string) => {
        let aux: MedicalProduct = medicalProducts.find(x => x.id === e) || medicalProducts[0]
        setInfo(aux)
        setVisible(true)
    }




    return (
        <CartProvider onClickInfo={onClickInfo} statePrdt={statePrdt} setPrdt={setPrdt}>
            <BarrTopNav>
                <div className="containerRoot flex-row">
                    <div style={{ width: "100%" }}>
                        <div className="cartStore containers container1">
                            <Container1 data={data} />
                        </div>

                        <div className={`cartStore containers container4 flex-row ${visible ? "reduc" : ""}`} style={{ justifyContent: "space-between" }}>
                            <Container4 element={statePrdt} />
                        </div>
                        <div className="cartStore containers container2">
                            <Container2 data={arrayCartStore} />
                        </div>
                    </div>
                    {
                        visible &&
                        <div className={`cartStore containers container3 fade-in-left`}>
                            <Container3 data={info} onClick={() => setVisible(false)} />
                        </div>
                    }
                </div>
            </BarrTopNav>
        </CartProvider>
    )
}
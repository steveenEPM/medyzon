
import { useParams } from "react-router-dom"
import { GoBack } from "../components/goBack"
import Container1 from "../containers/details.ctnr1"
import Container2 from "../containers/details.ctnr2"
import { medicalProducts } from "../data/product"
import type { MedicalProduct } from "../data/product"
import BarrTopNav from "../containers/navBar"



export default function ScreenDetails() {

    const { id } = useParams()


    let data: MedicalProduct = medicalProducts.find(
        product => product.id === id
    ) || medicalProducts[0];

    return (
        <BarrTopNav>
            <div className="details containers">
                <GoBack />
            </div>
            <div className="containers container1 details flex-row">
                <Container1 data={data} />
            </div>
            <div className="containers container2 details flex-row" style={{ gap: 60 }}>
                <Container2 data={data} />
            </div>

        </BarrTopNav>
    )

}


import Container1 from "../containers/index.ctnr1";
import Container2 from "../containers/index.ctnr2";
import Container3 from "../containers/index.ctnr3";
import Container4 from "../containers/index.ctnr4";
import BarrTopNav from "../containers/navBar";

import { medicalProducts } from "../data/product"


export default function ScreenIndex() {

    const data = medicalProducts.reverse().slice(1, 6)


    return (
        <BarrTopNav>
            <div className="index containers container1">
                <Container1 />
            </div>
            <div className="index containers container2">
                <Container2 />
            </div>
            <div className="index containers container3 flex-column">
                <Container3 />
            </div>
            <div className="index containers container4">
                <Container4 data={data} />
            </div>
        </BarrTopNav>
    )
}
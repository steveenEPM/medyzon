import { useState } from "react";
import type CartStore from "../data/myCart";
import { Icon_Eye, Icon_EyeOff } from "../components/icons3";
import { CtnrCartStore } from "./cartStrore.ctnr1";

export interface Props {
    data: CartStore[]
}


export default function Container2({ data }: Props) {

    const [visible, setVisible] = useState<boolean>(false)

    return (
        <>
            <div className="flex-row" style={{ justifyContent: "space-between", alignItems: "center" }}>
                <div>
                    <h1 style={{ fontSize: 30, fontFamily: "'Source Sans 3', sans-serif", fontWeight: "bold" }}>Historial</h1>
                </div>
                <button className="center_div"
                    onClick={() => setVisible(!visible)}
                    style={{ width: 40, height: 40, backgroundColor: visible ? "#2476fa" : "#80a2e8", borderStyle: "none", borderRadius: 180 }}
                >
                    {visible ? <Icon_Eye /> : <Icon_EyeOff />}
                </button>
            </div>
            {
                visible &&
                <div>
                    {
                        data.map((value, index) => (
                            <div key={index} className="fade-in-down">
                                <CtnrCartStore data={value} />
                                {
                                    index < data.length - 1 && <div style={{ width: "100%", height: 2, backgroundColor: "grey", margin: "30px 0px" }} />
                                }
                            </div>

                        ))
                    }
                </div>
            }
        </>
    )
}



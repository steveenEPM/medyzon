import type { ComponentType } from "react";
import { Search } from "../components/seacrh";
import { Icon_ArchiveBox, Icon_ArrowRight, Icon_Chip, Icon_HandHolding, Icon_Water } from "../components/icons";
import { useNavigate } from "react-router-dom";

export default function Container3() {

    return (
        <>
            <div style={{ width: "90%", alignSelf: "center" }}>
                <Search />
            </div>
            <h2>Explorar por categoría</h2>
            <div className="flex-row categoria">
                <Ctnr content="equipos" Icon={Icon_Water} index={1} />
                <Ctnr content="insumos" Icon={Icon_ArchiveBox} index={2} />
                <Ctnr content="otc" Icon={Icon_HandHolding} index={3} />
                <Ctnr content="dispositivos" Icon={Icon_Chip} index={4} />
            </div>
        </>
    )
}


const keyIndex: Record<number, {
    colorIcon: string,
    clrBackgroud: string,

}> = {
    1: {
        colorIcon: "#2563EB",
        clrBackgroud: "#d1e0ff"
    },
    2: {
        colorIcon: "#059669",
        clrBackgroud: "#c9f8d7"

    },
    3: {
        colorIcon: "#D97706",
        clrBackgroud: "#fff5cb"

    },
    4: {
        colorIcon: "#7C3AED",
        clrBackgroud: "#d8d1f9"

    }
}


function Ctnr({ content, Icon, index }: {
    Icon: ComponentType<{ size: number, color: string }>
    content: string,
    index: number
}) {

    const { colorIcon, clrBackgroud } = keyIndex[index]
    const navigation = useNavigate()

    return (
        <button className={`flex-row  item_ctgr item_${index}`} style={{ backgroundColor: clrBackgroud }}
            onClick={() => navigation('/catalogo', {
                state: {
                    catalog: index
                }
            })}
        >
            <div className="flex-column" style={{ height: "100%", justifyContent: "space-between", alignItems: "flex-start" }}>
                <h3 style={{ fontSize: 16, textTransform: "capitalize" }}>{content}</h3>
                <div className="flex-row" style={{ alignItems: "center" }}>
                    <div className="center_div" style={{ width: 20, height: 20, borderRadius: 180, backgroundColor: "#454444" }}>
                        <Icon_ArrowRight size={12} color="#FFFFFF" />
                    </div>
                    <span>Ir</span>
                </div>
            </div>
            <Icon size={60} color={colorIcon} />
        </button >
    )
}
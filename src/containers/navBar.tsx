import type React from "react"
import Image from "../asset/logoIcon.png"
import {  type ComponentPropsWithoutRef, type ComponentType } from "react"
import { Icon_Notifications } from "../components/icons2"
import { Icon_CartStore, Icon_Home, Icon_Store, Icon_User } from "../components/icons3"
import { useNavigate } from "react-router-dom"
import { useLocation } from 'react-router-dom';

export default function BarrTopNav({ children }: {
    children: React.ReactNode
}) {

    const navigation = useNavigate()

    const { pathname } = useLocation();



    return (
        <>
            <div className="flex-row navBarTop" style={{ justifyContent: "space-between", marginRight: 30, alignItems: "center" }}>
                <div className="flex-row" style={{ alignItems: "center", gap: 1 }}>
                    <img src={Image} alt={Image} width={85} height={50} />
                    <h1 style={{ fontWeight: 600, transform: "translateX(-13px)" }}>MediZone</h1>
                </div>
                <div className="flex-row" style={{ alignItems: "center", gap: 30 }}>
                    <Links links="Inicio" Icon={Icon_Home} active={pathname == "/"}
                        onClick={() => navigation("/")}
                    />
                    <Links links="Cátalogo de Productos" Icon={Icon_Store} active={pathname == "/catalogo"}
                        onClick={() => navigation("/catalogo")}
                    />
                    <Links links="Carrito de compras" Icon={Icon_CartStore} active={pathname == "/cart_store"}
                        onClick={() => navigation("/cart_store")}
                    />
                </div>
                <div className="flex-row" style={{ alignItems: "center", height: "100%" }}>
                    <a>
                        <Icon_Notifications color="black" size={20} />
                    </a>
                    <div className="flex-row" style={{ alignItems: "center" }}>
                        <Icon_User color="black" size={20} />
                        <span style={{ userSelect: "none" }}>user</span>
                    </div>
                </div>
            </div>
            <div style={{ marginTop: 46 }}>
                {children}
            </div>
        </>
    )

}
// 1. Extendemos los atributos nativos de la etiqueta <a> de HTML
interface LinksProps extends ComponentPropsWithoutRef<'a'> {
    Icon: ComponentType<{ size: number; color: string }>;
    links: string; // Nota: Como vimos antes, considera llamarlo "link" o "label" si es un solo texto.
    active?: boolean
}

const Links = ({ active, Icon, links, ...props }: LinksProps) => {

    return (
        <a className={`flex-row group1 ${active ? "active" : ""}`} {...props}>
            <div className="center_div" style={{ backgroundColor: active ? "#bccfee" : "", height: 30, width: 30, borderRadius: 30 }}>
                <Icon size={20} color="black" />
            </div>
            <span >{links}</span>
            <div className="cicle" />
        </a>
    )
}
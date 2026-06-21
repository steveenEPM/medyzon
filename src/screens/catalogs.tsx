import { useEffect, useState } from "react";
import { Search } from "../components/seacrh";
import Container1 from "../containers/catalogs.ctnr1";
import Container2 from "../containers/catalogs.ctnr2";
import { medicalProducts as data } from "../data/product"
import { useLocation } from "react-router-dom";
import BarrTopNav from "../containers/navBar";


export default function Catalogs() {


    const [stateFilter, setStateFilter] = useState<number>(0)
    const [stateCategory, setStateCategory] = useState<string>("todos")
    const { state } = useLocation()

    // Un mapa opcional para transformar el índice (1, 2, 3, 4) al nombre de tu categoría
    const categoryMap: Record<number, string> = {
        1: "equipos",
        2: "insumos",
        3: "otc",
        4: "dispositivos"
    };

    // Escuchar si viene un estado desde la navegación anterior
    useEffect(() => {
        if (state && state.catalog) {
            const catalogIndex = state.catalog;
            const targetCategory = categoryMap[catalogIndex];

            if (targetCategory) {
                setStateCategory(targetCategory);
            }
        }
    }, [state]); // 👈 Se ejecuta cuando cambia el estado de la navegación



    const filterData = data.filter(e => {
        if (stateFilter === 0) {
            return e
        } else {
            if (e.distance_km <= stateFilter)
                return e
        }

    }).filter(e => {
        if (stateCategory === "todos") {
            return e
        } else {
            if (e.category === stateCategory)
                return e
        }
    })


    return (
        <BarrTopNav>

            <div className="containers container1 catalogs flex-row" style={{ alignItems: "center" }}>
                <Container1 cant={filterData.length} />
            </div>
            <div className="containers catalogs" style={{
                margin: "0px 20px"
            }}>
                <Search />
            </div>
            <div className="containers container2 catalogs flex-row">
                <Container2 data={filterData} stateFilter={stateFilter} stateCategory={stateCategory}
                    setStateCategory={setStateCategory} setStateFilter={setStateFilter}
                />
            </div>
        </BarrTopNav>
    )

}
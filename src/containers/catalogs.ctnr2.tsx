import { Icon_InstantMix } from "../components/icons2"
import type { MedicalProduct } from "../data/product"
import { CatalogItem } from "./index.ctnr4"


interface PropsCtnr {
    stateFilter: number
    setStateFilter: (x: number) => void
    stateCategory: string
    setStateCategory: (x: string) => void
}

interface Props extends PropsCtnr {
    data: MedicalProduct[]
}


export default function Container2({ data, stateFilter, setStateFilter, stateCategory, setStateCategory }: Props) {


    /*
        const [statefilter, setStateFilter] = useState<number>(0)
        const [stateCategory, setStateCategory] = useState<string>("todos")
    */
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
        <>
            <div className="ctnrs ctnr1 flex-column" style={{ gap: 10 }}>
                <Ctnr1 stateFilter={stateFilter} stateCategory={stateCategory} setStateFilter={setStateFilter} setStateCategory={setStateCategory} />
            </div>
            <div className="ctnrs ctnr2 div-center flex-row" style={{ flexWrap: "wrap", padding: "12px 10px", gap: 16,width:"100%" }}>
                <Ctnr2 data={filterData} />
            </div>
        </>
    )

}


function Ctnr1({ stateFilter, setStateFilter, stateCategory, setStateCategory }: PropsCtnr) {


    return (
        <>
            <div className="flex-row" style={{ alignItems: "center" }}>
                <Icon_InstantMix size={30} color="#0A0A0A" />
                <h2>Filtros</h2>
            </div>

            {/**Distancia máxima */}
            <div>
                <h3>Distancia máxima</h3>
                <div className="flex-row" style={{ padding: "4px 6px", backgroundColor: "#F5F5F5" }}>
                    {
                        [0, 25, 50, 100].map((value, index) =>
                            <button className="div-center" key={index}
                                onClick={() => setStateFilter(value)}
                                style={{
                                    height: 40, width: 48, borderRadius: 5, borderStyle: "none", position: "relative", overflow: "hidden",
                                    backgroundColor: "transparent"
                                }}
                            >
                                <span
                                    style={{ fontSize: 11, position: "relative", zIndex: 2, fontWeight: value === stateFilter ? "700" : "500" }}
                                >
                                    {value === 0 ? `all km` : `${value} km`}
                                </span>
                                <div className={`circle ${stateFilter === value ? 'active' : ""}`} />
                            </button>
                        )
                    }
                </div>
            </div>

            {/**Categoría */}
            <div>
                <h3>Categoría</h3>
                <div className="flex-row" style={{ flexWrap: "wrap" }} >
                    {
                        ["todos", "equipos", "insumos", "otc","dispositivos"].map((value, index) => (
                            <button key={index} className={`item-category ${stateCategory === value ? "active" : ""}`}
                                onClick={() => setStateCategory(value)}
                            >
                                {value}
                            </button>
                        )
                        )
                    }
                </div>
            </div>

        </>
    )

}


function Ctnr2({ data }: { data: MedicalProduct[] }) {

    return (
        <>
            {
                data.map((value, index) => (
                    <div key={index}>
                        <CatalogItem data={value} />
                    </div>
                ))
            }
        </>
    )
}
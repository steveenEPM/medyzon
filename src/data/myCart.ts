export type ElementArr = {
    id: string,
    cant: number
    price?:number
}

export default interface CartStore {
    id_cart: string,
    estado: "abierto" | "pagado"
    element: ElementArr[]
    fecha ?: string
}




export const myCartStore: CartStore = {
    id_cart: "8f2b5",
    estado: "abierto",
    element: [
        {
            id: "695f292b9765341166713e5c", // Termómetro Digital Infrarrojo Sin Contacto
            cant: 3,
            price:8500
        },
        {
            id: "695f292b9765341166713e5a", // Oxímetro de Pulso Digital OxiSmart
            cant: 1,
            price:6000
        },
        {
            id: "695f292b9765341166713e5d", // Estetoscopio Cardiológico Elite
            cant: 2,
            price:45000
        },
        {
            id: "695f292b9765341166713e60", // Glucómetro Digital AccuCheck Smart
            cant: 4,
            price:9500
        }
    ]
}




const randomCartStore1: CartStore = {
    id_cart: "c4e1a",
    estado: "pagado",
    element: [
        {
            id: "695f292b9765341166713e5c", // Termómetro Digital Infrarrojo Sin Contacto
            cant: 3,

        },
        {
            id: "695f292b9765341166713e5a", // Oxímetro de Pulso Digital OxiSmart
            cant: 1
        },
        {
            id: "695f292b9765341166713e5d", // Estetoscopio Cardiológico Elite
            cant: 2
        },
        {
            id: "695f292b9765341166713e60", // Glucómetro Digital AccuCheck Smart
            cant: 4
        }
    ],
    fecha:"03 de noviembre de 2021:21:05:43"
}


 const randomCartStore2: CartStore = {
    id_cart: "7d93b",
    estado: "pagado",
    element: [
        {
            id: "695f292b9765341166713e5e", // Guantes de Nitrilo Examen Médico
            cant: 10
        },
        {
            id: "695f292b9765341166713e59", // Monitor de Signos Vitales VitalCheck Pro
            cant: 1
        },
        {
            id: "695f292b9765341166713e5f", // Tensiómetro Digital de Brazo AutoPress
            cant: 3
        },
        {
            id: "695f292b9765341166713e5a", // Oxímetro de Pulso Digital OxiSmart
            cant: 6
        }
    ],
    fecha:"14 de mayo de 2018:14:22:08"
}


export const arrayCartStore:CartStore[] = [randomCartStore1,randomCartStore2]
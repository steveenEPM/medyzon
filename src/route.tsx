import { createBrowserRouter, RouterProvider } from "react-router-dom"
import ScreenIndex from "./screens/index"
import ScreenDetails from "./screens/details"
import ScreenCatalog from "./screens/catalogs"
import ScreenCartStore from "./screens/cartStore"


export default function Routes() {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <ScreenIndex />
        },
        {
            path: "/catalogo",
            element: <ScreenCatalog />
        },
        {
            path: "/detalle/:id",
            element: <ScreenDetails />
        },
        {
            path: "/cart_store",
            element: <ScreenCartStore />
        },


    ])

    return <RouterProvider router={router} />
}
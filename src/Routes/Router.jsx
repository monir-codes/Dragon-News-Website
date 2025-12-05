import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../Pages/Home";
import Category from "../Pages/Category";

const router = createBrowserRouter([
        {
            path: "/",
            Component: HomeLayout,
            children: [
                {
                    path: "/",
                    Component: Home
                },
                {
                    path: "/category/:id",
                    Component: Category
                }
            ]
        },
    ])

export default router;
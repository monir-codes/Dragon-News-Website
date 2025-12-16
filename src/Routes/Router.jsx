import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../Pages/Home";
import CategoryNews from "../Pages/CategoryNews";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import AuthLayout from "../layouts/AuthLayout";
import NewsDetails from "../Pages/NewsDetails";

const router = createBrowserRouter([
        {
            path: "/",
            Component: HomeLayout,
            children: [
                {
                    path: "/category",
                    Component: Home
                },
                {
                    path: "/category/:id",
                    Component: CategoryNews,
                    loader: ()=> fetch("/news.json")
                }
            ]
        },
        {
            path: "/auth",
            Component: AuthLayout,
            children:[
                {
                    path: "/auth/login",
                    Component: Login,
                },
                {
                    path: "/auth/registration",
                    Component: Register,
                }
            ]
        },
        {
            path: "/news/:id",
            Component: NewsDetails,
            loader: ()=> fetch("/news.json"),
        }
    ])

export default router;
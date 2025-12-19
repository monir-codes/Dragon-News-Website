import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../Pages/Home";
import CategoryNews from "../Pages/CategoryNews";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import AuthLayout from "../layouts/AuthLayout";
import NewsDetails from "../Pages/NewsDetails";
import PrivateRoute from "../AuthProvider/PrivateRoute";
import Loading from "../Pages/Loading";

const router = createBrowserRouter([
        {
            path: "/",
            Component: HomeLayout,
            children: [
                {
                    path: "",
                    Component: Home
                },
                {
                    path: "/category/:id",
                    Component: CategoryNews,
                    loader: ()=> fetch("/news.json"),
                    hydrateFallbackElement: <Loading></Loading>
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
            element: (
                <PrivateRoute>
                <NewsDetails></NewsDetails>
                </PrivateRoute>
            ),
            loader: ()=> fetch("/news.json"),
            hydrateFallbackElement: <Loading></Loading>
        }
    ])

export default router;
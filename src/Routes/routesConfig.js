import * as React from "react";
import { v4 } from "uuid";

const routerConfig = [
    {
        key: v4(),
        path: "/",
        component: React.lazy(() => import("@/pages/Home"))
    },
    {
        key: v4(),
        path: "/comments",
        component: React.lazy(() => import("@/pages/Comments"))
    },
    {
        key: v4(),
        path: "/counter",
        component: React.lazy(() => import("@/pages/Counter"))
    },
    {
        key: v4(),
        path: "/products",
        component: React.lazy(() => import("@/pages/Products"))
    },
    {
        key: v4(),
        path: "/profile",
        component: React.lazy(() => import("@/pages/Profile"))
    },
    {
        key: v4(),
        path: "/weather",
        component: React.lazy(() => import("@/pages/Weather"))
    },
    {
        key: v4(),
        path: "/todo",
        component: React.lazy(() => import("@/pages/Todo"))
    }
];

export default routerConfig;

import * as React from "react";
import { v4 } from "uuid";

const routerConfig = [
    {
        key: v4(),
        name: "Home",
        path: "/",
        component: React.lazy(() => import("@/pages/Home"))
    },
    {
        key: v4(),
        name: "Comments",
        path: "/comments",
        component: React.lazy(() => import("@/pages/Comments"))
    },
    {
        key: v4(),
        name: "Counter",
        path: "/counter",
        component: React.lazy(() => import("@/pages/Counter"))
    },
    {
        key: v4(),
        name: "Products",
        path: "/products",
        component: React.lazy(() => import("@/pages/Products"))
    },
    {
        key: v4(),
        name: "Profile",
        path: "/profile",
        component: React.lazy(() => import("@/pages/Profile"))
    },
    {
        key: v4(),
        name: "Weather",
        path: "/weather",
        component: React.lazy(() => import("@/pages/Weather"))
    },
    {
        key: v4(),
        name: "Todo",
        path: "/todo",
        component: React.lazy(() => import("@/pages/Todo"))
    },
    {
        key: v4(),
        name: "Comp",
        path: "/comp",
        component: React.lazy(() => import("@/pages/compView"))
    }
];

export default routerConfig;

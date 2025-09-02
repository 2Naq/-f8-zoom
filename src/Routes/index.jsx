import { Route, Routes } from "react-router";
import routerConfig from "./routesConfig";
import { SupperManLoading } from "@/components/loading";
import NotFound from "@/pages/notFound/404";
import { Fragment, Suspense } from "react";
import DefaultLayout from "@/components/layout/defaultLayout";

const AppRoutes = () => {
    return (
        <Routes>
            {routerConfig.map((itemRout) => {
                const { path, key, component: Component } = itemRout;
                const AppLayout =
                    itemRout?.layout === null ? Fragment : itemRout?.layout || DefaultLayout;
                return (
                    <Route
                        key={key}
                        path={path}
                        element={
                            <AppLayout>
                                <Suspense fallback={<SupperManLoading />}>
                                    <Component />
                                </Suspense>
                            </AppLayout>
                        }></Route>
                );
            })}
            <Route
                path="*"
                element={<NotFound />}></Route>
        </Routes>
    );
};

export default AppRoutes;

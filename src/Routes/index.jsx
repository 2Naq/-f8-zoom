import { Route, Routes } from "react-router";
import routerConfig from "./routesConfig";
import { SupperManLoading } from "@/components/loading";
import NotFound from "@/pages/notFound/404";
import { Suspense } from "react";

const AppRoutes = () => {
    return (
        <Routes>
            {routerConfig.map((itemRout) => {
                return (
                    <Route
                        key={itemRout.key}
                        path={itemRout.path}
                        element={
                            <Suspense fallback={<SupperManLoading />}>
                                <itemRout.component />
                            </Suspense>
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

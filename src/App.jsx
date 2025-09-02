import AppRoutes from "@/Routes";
import { BrowserRouter, HashRouter } from "react-router";

function App() {
    return (
        <HashRouter>
            <AppRoutes></AppRoutes>
        </HashRouter>
    );
}

export default App;

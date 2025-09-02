import { _UseCx } from "@/utils/cn";
import Header from "../header";
import { AppFooter } from "../footer";

function DefaultLayout({ children }) {
    return (
        <>
            <Header />
            <main className={"mx-auto min-h-[calc(100vh-112px)] max-w-5xl pt-3"}>{children}</main>
            <AppFooter></AppFooter>
        </>
    );
}

export default DefaultLayout;

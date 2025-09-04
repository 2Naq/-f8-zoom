import routerConfig from "@/Routes/routesConfig";
import { NavLink } from "react-router";
import style from "./header.module.css";

const excludeRoutes = ["Home", "Comp"];

const Header = () => {
    return (
        <header
            className={
                "sticky top-0 z-50 flex h-14 flex-row items-center justify-start gap-3 border-b border-gray-700 bg-[#0e1217] px-4 py-3 text-white shadow backdrop-blur supports-[backdrop-filter]:bg-[#0e1217]/60"
            }>
            {/* Logo */}
            <a
                href={"/f8-zoom/#/"}
                // href={routerConfig[0]?.path}
                className={"flex items-center gap-2 text-lg no-underline"}>
                <img
                    src="https://fullstack.edu.vn/assets/f8-icon-lV2rGpF0.png"
                    alt="F8"
                    className="ml-10 size-9 rounded-sm object-contain"
                />
                <p className="font-bold">Trang chủ</p>
            </a>
            <ul className="flex flex-1 list-none flex-row justify-center gap-6 text-sm font-medium">
                {routerConfig.map((nav) => {
                    if (excludeRoutes.includes(nav?.name)) return null;
                    return (
                        <li key={nav.name}>
                            <NavLink
                                to={nav.path}
                                className={({ isActive }) => {
                                    const tw =
                                        "rounded px-2 py-2 text-base transition-all hover:translate-y-[-3px] hover:bg-orange-500 hover:shadow-[0_4px_8px_rgba(255,105,0,0.4)]";
                                    const active = isActive ? style.active : "";
                                    return tw + " " + active;
                                }}>
                                {nav.name}
                            </NavLink>
                        </li>
                    );
                })}
            </ul>
            <div className="_size-9 w-[167px]"></div>
        </header>
    );
};
export default Header;

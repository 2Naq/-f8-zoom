import { memo } from "react";

export const AppFooter = memo(() => {
    return (
        <div className="w-full bg-[#0e1217]/95 shadow backdrop-blur supports-[backdrop-filter]:bg-[#0e1217]/60">
            <div className="mx-4 flex h-14 items-center justify-center md:mx-6">
                <div className="text-muted-foreground text-left text-xs leading-loose md:text-sm">
                    Remember: <span className="font-bold">Hoang Sa</span> and{" "}
                    <span className="font-bold">Truong Sa</span> belong to{" "}
                    <div className="inline-flex items-center gap-1">
                        <span className="font-bold">Vietnam</span>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            x="0px"
                            y="0px"
                            viewBox="0 0 512 512"
                            xmlSpace="preserve"
                            className="w-6">
                            <path
                                fill="#d80027"
                                d="M196.641 85.337L0 85.337 0 426.663 196.641 426.663 512 426.663 512 85.337z"
                            />
                            <path
                                fill="#ffda44"
                                d="M256 157.279L278.663 227.026 352 227.026 292.668 270.132 315.332 339.881 256 296.774 196.668 339.881 219.332 270.132 160 227.026 233.337 227.026z"
                            />
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    );
});

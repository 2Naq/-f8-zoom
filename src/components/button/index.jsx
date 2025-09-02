import { cn } from "@/utils/cn";
import PropTypes from "prop-types";

const roundMap = {
    none: "rounded-none",
    sm: "rounded",
    md: "rounded-md",
    lg: "rounded-lg",
    xl: "rounded-xl",
    "2xl": "rounded-2xl",
    full: "rounded-full"
};
const sizeMap = {
    xs: "text-xs px-2 py-1",
    sm: "text-sm px-3 py-1.5",
    md: "text-sm px-3.5 py-2",
    lg: "text-base px-4 py-2.5"
};

const palette = {
    primary: {
        solid: "bg-orange-600 text-white hover:bg-orange-700",
        outline: "border border-orange-600 text-orange-600 hover:bg-orange-50",
        ghost: "text-orange-600 hover:bg-orange-50",
        link: "text-orange-600 underline underline-offset-2 hover:opacity-80"
    },
    secondary: {
        solid: "bg-gray-700 text-white hover:bg-gray-600",
        outline: "border border-gray-300 text-gray-900 hover:bg-gray-100",
        ghost: "text-gray-900 hover:bg-gray-100",
        link: "text-gray-900 underline underline-offset-2 hover:opacity-80"
    },
    success: {
        solid: "bg-green-600 text-white hover:bg-green-700",
        outline: "border border-green-600 text-green-700 hover:bg-green-50",
        ghost: "text-green-700 hover:bg-green-50",
        link: "text-green-700 underline underline-offset-2 hover:opacity-80"
    },
    danger: {
        solid: "bg-red-600 text-white hover:bg-red-700",
        outline: "border border-red-600 text-red-600 hover:bg-red-50",
        ghost: "text-red-600 hover:bg-red-50",
        link: "text-red-600 underline underline-offset-2 hover:opacity-80"
    }
};

/**
 * Renders a customizable button component.
 *
 * @param {React.ElementType} [props.as] - The element type to render as (e.g., "button", "a", "div").
 * @param {string} [color="primary"] - The color scheme of the button (e.g., "primary", "secondary").
 * @param {string} [size="md"] - The size of the button (e.g., "sm", "md", "lg").
 * @param {string} [rounded="md"] - The border radius style of the button (e.g., "sm", "md", "lg", "full").
 * @param {string} [variant="solid"] - The visual variant of the button (e.g., "solid", "outline", "ghost").
 * @param {React.ReactNode} children - The content to display inside the button.
 * @param {string} [className] - Additional CSS classes to apply to the button.
 * @param {prop} [...props] - Additional props passed to the underlying element.
 * @returns {JSX.Element} The rendered button component.
 */
function Button({
    as,
    color = "primary",
    size = "md",
    rounded = "md",
    variant = "solid",
    children,
    className,
    ...props
}) {
    const styleBase =
        "inline-flex items-center justify-center font-medium transition-colors focus:outline-none _focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
    const roundClass = roundMap[rounded] || roundMap.md;
    const sizeClass = sizeMap[size] || sizeMap.md;
    const variantClass = palette?.[color]?.[variant] || palette.primary.solid;

    const compClass = cn(styleBase, variantClass, roundClass, sizeClass, className);
    const Comp = as ? as : "button";

    return (
        <Comp
            className={compClass}
            {...props}>
            {children}
        </Comp>
    );
}

Button.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
    as: PropTypes.oneOfType([PropTypes.string, PropTypes.elementType]),

    variant: PropTypes.oneOf(["solid", "outline", "ghost", "link"]),
    color: PropTypes.oneOf(["primary", "secondary", "success", "danger"]),
    size: PropTypes.oneOf(["xs", "sm", "md", "lg"]),
    rounded: PropTypes.oneOf(["none", "sm", "md", "lg", "xl", "2xl", "full"])
};

export default Button;

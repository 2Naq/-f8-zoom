import classNames from "classnames/bind";
import clsx, { ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Fnc cn (ClassName) là một hàm kết hợp các class CSS sử dụng clsx (xử lý logic Class) và tailwind-merge.
 * twMerge dùng để loại bỏ các sự trùng lặp các className, đảm bảo rằng các class
 * được áp dụng một cách hiệu quả và không xung đột trong Tailwind CSS.
 *
 *Thông tin về {@link https://github.com/lukeed/clsx clsx on GitHub}
 *
 *Thông tin về {@link https://github.com/mertJF/tailwind-merge tailwind-merge on GitHub}
 *
 *Thông tin về {@link https://cva.style/docs/getting-started/variants Class-variance-authority}
 * @param {ClassValue[]} inputs - Danh sách các class và/hoặc đối tượng chứa các class điều kiện.
 * @returns {string} Chuỗi class đã được tối ưu hóa, là một thuộc tính class của một element HTML.
 */
export function cn(...inputs: ClassValue[]) {
    // cn => ClassName
    return twMerge(clsx(inputs));
}

/**
 * Tạo ra một hàm `clsx` được liên kết với một đối tượng styles css module.
 *
 * @param {Record<string, string>} styles - Đối tượng chứa các cặp key-value mà key là tên class và value là giá trị CSS tương ứng.
 * @returns {Function} Hàm clsx đã được liên kết, sẵn sàng để sử dụng với đối tượng styles đã truyền.
 */
export function _UseCx(styles: Record<string, string>) {
    return classNames.bind(styles);
}

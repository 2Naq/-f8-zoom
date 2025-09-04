import SpanLoading from "@/components/loading/spanLoading";
import { cn } from "@/utils/cn";
import { Link, Mail, MapPin, Phone } from "lucide-react";
import { useEffect, useState } from "react";

// const data = {
//     id: 1,
//     name: "Leanne Graham",
//     username: "Bret",
//     email: "Sincere@april.biz",
//     address: {
//         street: "Kulas Light",
//         suite: "Apt. 556",
//         city: "Gwenborough",
//         zipcode: "92998-3874",
//         geo: {
//             lat: "-37.3159",
//             lng: "81.1496"
//         }
//     },
//     phone: "1-770-736-8031 x56442",
//     website: "hildegard.org",
//     company: {
//         name: "Romaguera-Crona",
//         catchPhrase: "Multi-layered client-server neural-net",
//         bs: "harness real-time e-markets"
//     }
// };

function InitialsAvatar({ name }) {
    const initials = (name || "?")
        .split(" ")
        .map((word) => word[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();
    return (
        <div className="grid size-14 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 font-semibold text-white">
            {initials}
        </div>
    );
}

function Field({ iconField, classField, children }) {
    const Icon = iconField ? iconField : null;
    return (
        <>
            <div
                className={cn("relative flex gap-2 text-gray-600 hover:text-blue-500", classField)}>
                {Icon && <Icon className="mt-1 size-4" />}
                {children}
            </div>
        </>
    );
}

const toHttps = (url) => {
    if (!url) return "";
    return url.startsWith("http://") || url.startsWith("https://") ? url : `https://${url}`;
};

function Profile() {
    const [dataProfile, setDataProfile] = useState("");
    const [loading, setLoading] = useState(true);

    const website = toHttps(dataProfile.website);

    useEffect(() => {
        async function fetchUser() {
            try {
                const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
                const data = await res.json();
                setDataProfile(data);
            } catch (err) {
                console.error("Lỗi fetch:", err);
            } finally {
                setLoading(false);
            }
        }
        fetchUser();
    }, []);

    return (
        <div className="mx-auto flex min-h-[calc(100vh-124px)] max-w-xl items-center">
            <div className="w-full max-w-xl">
                {loading ? (
                    <div className="flex justify-center gap-0">
                        <SpanLoading className={"mr- mt-1 size-4"} />
                        <p>Đang tải dữ liệu...</p>
                    </div>
                ) : (
                    <div className="rounded-2xl bg-white p-6 shadow">
                        <div className="flex gap-4">
                            <InitialsAvatar name={dataProfile.name} />
                            <div className="flex flex-col space-y-1 text-gray-500 not-first:text-sm">
                                <div className="flex flex-row justify-center gap-2 text-lg">
                                    <h1 className="font-bold text-gray-700">{dataProfile.name}</h1>
                                    <p>•</p>
                                    <p className="">@{dataProfile.username}</p>
                                </div>
                                <Field iconField={Phone}>
                                    <a
                                        href={`tel:${dataProfile.phone}`}
                                        className="hover:no-underline">
                                        {dataProfile.phone}
                                    </a>
                                </Field>
                                <Field iconField={Mail}>
                                    <a
                                        href={`mailto:${dataProfile.email}`}
                                        className="hover:no-underline">
                                        {dataProfile.email}
                                    </a>
                                </Field>
                                <Field iconField={MapPin}>
                                    {dataProfile.address?.street}, {dataProfile.address?.city}
                                </Field>
                                <Field iconField={Link}>
                                    {website ? (
                                        <a
                                            href={website}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="cursor-pointer hover:no-underline">
                                            {dataProfile.website}
                                        </a>
                                    ) : (
                                        "—"
                                    )}
                                </Field>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Profile;

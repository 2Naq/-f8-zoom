import Button from "@/components/button";
import { useState } from "react";

const weatherData = {
    hanoi: { city: "Hà Nội", temp: 28, weather: "☀ Nắng", humidity: 65 },
    hcm: { city: "TP.HCM", temp: 32, weather: "⛅ Có mây", humidity: 78 },
    danang: { city: "Đà Nẵng", temp: 30, weather: "🌧 Mưa nhẹ", humidity: 82 }
};

function Weather() {
    const [selected, setSelected] = useState("hanoi");
    const [data, setData] = useState(weatherData);

    const handleChange = (e) => {
        setSelected(e.target.value);
    };

    const handleRefresh = () => {
        setData((prev) => {
            const newData = { ...prev };
            const city = selected;
            const current = prev[city];
            newData[city] = {
                ...current,
                temp: current.temp + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 5),
                humidity:
                    current.humidity +
                    (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 5)
            };
            return newData;
        });
    };

    const weather = data[selected];

    return (
        <div className="flex min-h-[calc(100vh-124px)] items-center justify-center text-black">
            <div className="w-80 rounded-xl bg-white p-6 text-center shadow">
                <h1 className="mb-4 text-xl font-bold">Thông tin thời tiết</h1>
                <select
                    value={selected}
                    onChange={handleChange}
                    className="mb-4 w-full rounded border px-3 py-2">
                    <option value="hanoi">Hà Nội</option>
                    <option value="hcm">TP.HCM</option>
                    <option value="danang">Đà Nẵng</option>
                </select>

                <div className="space-y-2 text-left">
                    <p>
                        <strong>Thành phố:</strong> {weather.city}
                    </p>
                    <p>
                        <strong>Nhiệt độ:</strong> {weather.temp}°C
                    </p>
                    <p>
                        <strong>Tình trạng:</strong> {weather.weather}
                    </p>
                    <p>
                        <strong>Độ ẩm:</strong> {weather.humidity}%
                    </p>
                </div>

                <Button
                    onClick={handleRefresh}
                    className="mt-4 w-full">
                    Làm mới
                </Button>
            </div>
        </div>
    );
}

export default Weather;

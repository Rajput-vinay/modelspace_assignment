const BASE = import.meta.env.VITE_API_URL


async function request(path, options) {
    const res = await fetch(BASE + path, options);

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
        throw new Error(data.message || "Request failed");
    }

    return data.data;
}
export function uploadModel(file) {
    const body = new FormData();

    body.append("model", file);

    return request("/api/models", {
        method: "POST",
        body: body
    });
}


export const saveSettings = (settings) =>
    request("/api/settings", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(settings)
    });

export const getSettings = () => request("/api/settings")
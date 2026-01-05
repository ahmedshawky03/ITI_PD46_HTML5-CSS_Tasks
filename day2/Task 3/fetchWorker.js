// fetchWorker.js
self.onmessage = async function (e) {
    const url = e.data;

    try {
        const response = await fetch(url);
        const data = await response.json();
        self.postMessage(data);
    } catch (error) {
        self.postMessage({ error: error.message });
    }
};

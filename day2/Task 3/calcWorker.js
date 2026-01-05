// calcWorker.js
self.onmessage = function (e) {
    const { a, b, operation } = e.data;

    const start = Date.now();


    let dummy = 0;
    for (let i = 0; i < 1e9; i++) {
        dummy += i % 3;
    }

    let result;
    switch (operation) {
        case "add":
            result = a + b;
            break;
        case "sub":
            result = a - b;
            break;
        case "mul":
            result = a * b;
            break;
        case "div":
            result = b !== 0 ? a / b : "Cannot divide by zero";
            break;
        default:
            result = "Unknown operation";
    }

    const end = Date.now();

    self.postMessage({
        result: result,
        time: (end - start) + " ms"
    });
};

function podziel(a, b) {
    if (b === 0) {
        throw new Error("nie mozesz przez 0");
    }
    return a / b;
}

try {
    podziel(10, 0);
} catch (error) {
    console.error("problem:", error.message);
}

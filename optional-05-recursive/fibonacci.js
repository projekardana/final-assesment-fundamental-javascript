function fibonacci(n) {
    if (n < 0) {
        throw new Error("Fibonacci hanya untuk bilangan bulat >= 0");
    }

    // Base cases untuk rekursi
    if (n === 0) return 0;
    if (n === 1) return 1;

    // Recursive case: fungsi memanggil dirinya sendiri
    return fibonacci(n - 1) + fibonacci(n - 2);
}

// Jangan hapus kode di bawah ini!
export default fibonacci;

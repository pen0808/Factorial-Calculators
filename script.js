function factorial(n) {

    // Handle negative numbers
    if (n < 0) {
        return "Error: Factorial not defined for negative numbers";
    }

    // 0! is 1
    if (n === 0) {
        return 1;
    }

    let result = 1;

    for (let i = 1; i <= n; i++) {
        result = result * i;
    }

    return result;
}

// Usage
console.log(factorial(5)); // 120
console.log(factorial(0)); // 1

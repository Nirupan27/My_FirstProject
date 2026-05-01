function celsiusToFahrenheit(celsius){
    return  (celsius * 9 / 5) + 32;
}

function fahrenheitToCelsius(fahrenheit){
    return (fahrenheit - 32) / 1.8;
}

console.log(`20°C = ${celsiusToFahrenheit(20)}°F`);
console.log(`68°F = ${fahrenheitToCelsius(68)}°C`);
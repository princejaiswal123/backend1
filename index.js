const isPrime = require('./isPrime')

const numbers = [2, 10, 17, 21, 29];
     numbers.forEach(n => {
    const result = isPrime(n)
         ? `${n} is a prime number.`
        : `${n} is not a prime number.`
    console.log(result)
})
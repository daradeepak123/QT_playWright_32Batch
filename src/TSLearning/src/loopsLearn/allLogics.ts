

export function primeCheck(num: number) {
    let primeCheck: number = num
    let flagPrimeCheck: boolean = true
    for (let i = 2; i < primeCheck; i++) {
        if (primeCheck % i == 0) {
            flagPrimeCheck = false
        }
    }

    if (flagPrimeCheck) {
        console.log(primeCheck + " is a prime number")
    }
    else {
        console.log(primeCheck + " is not a prime number")
    }

}
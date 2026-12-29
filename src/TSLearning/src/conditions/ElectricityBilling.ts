

let name: string = "John"
let lMonth: number = 10000
let cMonth: number = 10350
let units: number = cMonth - lMonth
let bill: number = 0
let loc: string = "u"  // v-village  t - town  u - urban


if (loc == "v") {

    if (units < 200) {
        bill = units * 2
    }
    else if (units >= 200 && units < 400) {
        bill = units * 4
    }
    else if (units >= 400 && units < 600) {
        bill = units * 7
    }
    else if (units >= 600 && units < 800) {
        bill = units * 10
    }
    else if (units >= 800) {
        bill = units * 13
    }
}
else if (loc == "t") {

    if (units < 200) {
        bill = units * 4
    }
    else if (units >= 200 && units < 400) {
        bill = units * 6
    }
    else if (units >= 400 && units < 600) {
        bill = units * 9
    }
    else if (units >= 600 && units < 800) {
        bill = units * 13
    }
    else if (units >= 800) {
        bill = units * 15
    }

}
else if (loc == "u") {

    if (units < 200) {
        bill = units * 6
    }
    else if (units >= 200 && units < 400) {
        bill = units * 8
    }
    else if (units >= 400 && units < 600) {
        bill = units * 10
    }
    else if (units >= 600 && units < 800) {
        bill = units * 15
    }
    else if (units >= 800) {
        bill = units * 20
    }

}
else {
    console.log("Enter locality as v/t/u only and they stands for v-village  t - town  u - urban")
}



bill += 150


console.log("Hello mr/ms" + name + " you need to pay " + bill + "\-")
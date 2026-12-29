

let str: string = "helllo"

console.log(str.charAt(0))
console.log(str.concat(" hello"))
console.log(str.endsWith("hell"))
console.log(str.includes("hel"))
console.log(str.indexOf("l"))
console.log(str.indexOf("l"))
console.log(str.lastIndexOf("l"))
console.log(str.length)
console.log(str.replaceAll("l","e"))
console.log(str.substring(2,4))
console.log(str.toLowerCase())
console.log(str.toUpperCase())
for (let i = 0; i < str.length; i++) {
    if (str.charAt(i) == "l") {
        if (!str.indexOf("l") && !str.lastIndexOf("l")) {
            console.log(" Index value  " + i)
        }
    }

}
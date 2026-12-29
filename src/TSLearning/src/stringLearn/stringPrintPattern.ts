

let strPrint: string = "Hello"

console.log("THis is length          ---> "+strPrint.length)
console.log("THis is indexing length ---> "+(strPrint.length-1))


console.log(strPrint)

for (let i: number = 0; i <= strPrint.length; i++)   // 0 
{
    console.log(strPrint.charAt(i))
}
console.log("-----------------")

for (let i = strPrint.length - 1; i >= 0; i--) 
{
    console.log(strPrint.charAt(i))
}
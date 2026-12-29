import { reverseGivenString } from "./allLogics";


let strPal:string="word"
let revValue:string=reverseGivenString(strPal)

if(strPal.includes(revValue))
{
    console.log(strPal+" is a palindrome")
}
else 
{
    console.log(strPal+" is not a palindrome")
}
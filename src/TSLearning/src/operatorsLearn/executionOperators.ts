import {plusEqual,OpLearn} from './AllLogic' 

let numberr:number=10
console.log(numberr)

numberr+=10
console.log(numberr)

numberr-=20

console.log(numberr)

numberr*=100
console.log(numberr)

numberr+=100
console.log(numberr)
numberr/=2
console.log(numberr)


let resPlus:number=plusEqual(numberr,50)
console.log(resPlus)

resPlus=plusEqual(resPlus,numberr)
console.log(resPlus)




let obj:OpLearn=new OpLearn()

console.log(obj.minusEqual(500,250))

let incOp:number=100
incOp++
console.log(incOp)
incOp--
console.log(incOp)


let varValue:number=100
console.log(++varValue)
console.log(--varValue)
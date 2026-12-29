

let arrNum:number[]=[]


arrNum.shift()
arrNum.unshift(900)


console.log(arrNum.length)
console.log(arrNum)
arrNum.push(1)
arrNum.push(2)
arrNum.push(3)
arrNum.push(4)
arrNum.push(5)

for(let i=1;i<=10;i++)
{
	arrNum[arrNum.length]=i
}



for(let i=0;i<arrNum.length;i++)
{
    console.log(arrNum[i])
}   



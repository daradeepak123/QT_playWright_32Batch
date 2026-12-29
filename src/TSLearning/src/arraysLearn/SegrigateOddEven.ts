


let numbersArray:number[]=[]
let odd:number[]=[]
let even:number[]=[]
let ecount:number=0
let ocount:number=0

for(let i=0;i<100;i++)
{
numbersArray[i]=i+1
}

for(let aa of numbersArray)
{
	if(aa%2==0)
	{
		even.push(aa)
        ecount++
	}
	else
	{
		odd.push(aa)
        ocount++
	}
}


for(let aa of even)
{
    console.log("this is even array -> "+aa)
}


for(let aa of odd)
{
    console.log("this is odd array---> "+aa)
}

console.log("Even numbers -> "+ecount)
console.log("Odd number -> "+ ocount)
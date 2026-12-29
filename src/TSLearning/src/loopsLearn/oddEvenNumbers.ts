

let even:number=0
let odd:number=0


for(let i=1;i<=100;i++)
{
	if(i%2==0)
	{
		console.log("Given number "+i+" is even")
        even++
	}
	else
	{
		console.log("Given number "+i+" is odd")
        odd++
	}
}
console.log("We have "+even+" evens")
console.log("We have "+odd+" odds")
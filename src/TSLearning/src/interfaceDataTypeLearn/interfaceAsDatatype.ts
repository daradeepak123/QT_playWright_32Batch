

interface mets{

    hello():void
    hello1():void

}

class impl implements mets{

    hello():void
    {

    }

    hello1(): void {
        
    }


}





interface employee{

	name:string
	id:number
	age:number
	email:string
	
}

let john:employee={
	name:"john",
	id:101,
	age:21,
	email:"john@john.com"
}

let sam:employee={
	name:"sam",
	id:101,
	age:21,
	email:"john@john.com"
}

let mam:employee={
	name:"mam",
	id:101,
	age:21,
	email:"john@john.com"
}
let emma:employee={
	name:"emma",
	id:101,
	age:21,
	email:"john@john.com"
}

console.log(emma)


function allDetails(det:employee)
{
    console.log(det)
}

allDetails(john)

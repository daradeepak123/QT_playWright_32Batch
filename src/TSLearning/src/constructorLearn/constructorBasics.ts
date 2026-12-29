

class constructorBasics {

    name: string =""
    company: string 

    constructor(name: string) {
        this.name = name;
        this.company = "Codevolution";
    }
}


let obj:constructorBasics = new constructorBasics("Hello World");

console.log(obj.name);

let obj1:constructorBasics = new constructorBasics("Hello World 1");

console.log(obj1.name);
console.log(obj1.company);
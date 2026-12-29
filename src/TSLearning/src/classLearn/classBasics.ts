
let a: number = 10
let b: number = 20

function hello()
{
    console.log("Hello, World!");
}
hello()

export class basicsLearn{
    static a:number=20
    static b:number=20
    c:string="this is instance variable"

   public static  hi()
    {
        console.log("Hello, World!");
    }


}
let obj:basicsLearn=new basicsLearn()
let obj1:basicsLearn=new basicsLearn()

basicsLearn.hi()
console.log("this is static value "+basicsLearn.a)
console.log("this is instance value "+obj.c)
console.log("this is instance value "+obj1.c)








class A1 {

    a: number = 500
    b: string = "500"
    c: boolean = true

    public helloMet() {
        console.log(this.a)

    }
}

class A2 extends A1 {
    aa:number=this.a

    hi() {
        console.log(this.a)

    }


}



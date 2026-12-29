

abstract class Car {

    abstract fourWHeels(): void
    abstract fourDoors(): void
    abstract seatingCapacity5Ot7(): void
    abstract rearShield(): void
    abstract windshield(): void

    seatbelt() {
        console.log("good seatbelt")
    }
}


class Maruthi extends Car {
    fourWHeels(): void {
       console.log("Poor quality")
    }

    fourDoors(): void {
        console.log("poor quality")
    }
    seatingCapacity5Ot7(): void {
        console.log("poor quality")
    }
    rearShield(): void {
        console.log("poor quality")
    }
    windshield(): void {
        console.log("poor quality")
    }


}


class Ford extends Car {

    fourWHeels(): void {
        console.log("medium quality")
    }
    fourDoors(): void {
        console.log("medium quality")
    }
    seatingCapacity5Ot7(): void {
        console.log("medium quality")
    }
    rearShield(): void {
        console.log("medium quality")
    }
    windshield(): void {
        console.log("medium quality")
    }


}


 let objCar:Car=new Maruthi()

objCar.fourDoors()
objCar.seatbelt()
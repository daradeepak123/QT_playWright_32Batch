

class Bank
{
    name:string=""
	accNo:number=0
	private balance:number=500000

    withdraw(amountDraw:number)
    {
        if(this.balance>amountDraw)
        {
            let balance:number=6000
            this.balance=this.balance-amountDraw
            console.log("Please collect your amount "+amountDraw)
            console.log("Your current balance is "+this.balance)
        }
        else
        {
            console.log("insufficient balance")
        }
    }

}

class Bank1 extends Bank
{
    withdraw(amountDraw: number): void {
        
    }

}

class Bank2 extends Bank
{
    withdraw(amountDraw: number): void {
        
    }

}



let objBank:Bank=new Bank()
objBank.withdraw(100000)
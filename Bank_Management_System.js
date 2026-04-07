//Bank management system by Tolueen

//class of bank
class Bank {
    constructor(){   //constructor is a special method that is used to to allow an input when a variable is not known
        this.customers = []  
        this.accounts = []
        
    }

    static bankName = "Tolueen Bank"

    addCustomer(customer){
        this.customers.push(customer)
        console.log(`${customer.name} with customer identificaton number ${customer.customerId} has been added to ${Bank.bankName}`)  
    }

    addAccount(account){
        this.accounts.push(account)
    }

    static getBankName(){
        return Bank.bankName;
    }

}




//class of customer
class Customer {
    constructor(customerId, name){
        this.customerId = customerId
        this.name = name
        this.accounts = []; 
    }
    addAccount(account){
        this.accounts.push(account)
    }

}




//class of account
class Account {
    constructor(accountNumber, balance){
        this.accountNumber = accountNumber
        this.balance = balance || 0
    }
    deposit(amount){
        this.balance += amount
        console.log(`You have deposited ${amount}. Your new balance is ${this.balance}`)
    }



    withdraw(amount){
        if (amount > this.balance ){
            console.log("Insufficient funds", `Your current balance is ${this.balance}`)
        }
        else{
            this.balance -= amount
            console.log(`You have withdrawn ${amount}. Your new balance is ${this.balance}`)
        }
    }

}






const bank = new Bank();

const customer1 = new Customer("C001","Tolu");

bank.addCustomer(customer1);  // adding a customer to the bank

const bankAccount= new Account("789004793641");
bank.addAccount(bankAccount);  // adding an account to the bank


bankAccount.deposit(90000);  // depositing money into the account
bankAccount.withdraw(2000);  // withdrawing money from the account
console.log(`Current Account Balance: ${bankAccount.balance}`)  // checking the current balance of the account
console.log(`The Bank name is ${Bank.getBankName()}`)  // getting the name of the bank
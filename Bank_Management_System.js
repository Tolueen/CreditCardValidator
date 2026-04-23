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
//account class is an abstract class that cannot be instantiated directly, it serves as a blueprint for other account types like savingsAccount and currentAccount
class Account {
    #accountNumber; // private property that cannot be accessed outside the class
    #balance; // private property that cannot be accessed outside the class
    
    constructor(accountNumber, balance){
        if (this.constructor === Account) {
            throw new Error("Cannot instantiate an abstract class")
        }
    
        this.#accountNumber = accountNumber
        this.#balance = balance || 0
    }
    get balance(){
        return this.#balance // getter method to access the private balance property
    }
    get accountNumber(){
        return this.#accountNumber //getter method to access the private accountNumber property
    }

    deposit(amount){
        this.#balance += amount
        console.log(`You have deposited ${amount}. Your new balance is ${this.#balance}`)
    }


    withdraw(amount){
        if (amount > this.#balance ){
            console.log("Insufficient funds", `Your current balance is ${this.#balance}`)
        }
        else{
            this.#balance -= amount
            console.log(`You have withdrawn ${amount}. Your new balance is ${this.#balance}`)
        }
    }

    accounttype(){ //this will be overridden by the subclasses to specify the type of account, it is an abstract method that cannot be implemented in the account class
        throw new Error("Method 'accounttype()' cannot be implemented.")
    }

}

//class of savings account that inherits from the account class
class savingsAccount extends Account {
    constructor(accountNumber, balance, interestRate){
        super(accountNumber, balance)
        this.interestRate = interestRate
    }       

    addinterest(){
        const interest = this.balance * this.interestRate
        this.deposit(interest)
        console.log(`Interest of ${interest} has been added. Your new balance is ${this.balance}`)
    }

    accounttype(){ //this method overrides the accounttype method in the account class to specify that this is a savings account
        return "This is a Savings Account"
    }
}


class currentAccount extends Account {
    constructor(accountNumber, balance, overdraftLimit){
        super(accountNumber, balance)
        this.overdraftLimit = overdraftLimit
    }       

        addoverdraft(amount){
            this.balance += amount
            console.log(`Overdraft of ${amount} has been added. Your new balance is ${this.balance}`)
        }

    accounttype(){ //this method overrides the accounttype method in the account class to specify that this is a current account
        return "This is a Current Account"
    }
}

const bank = new Bank();

const customer1 = new Customer("C001","Tolu"); // creating a new customer

bank.addCustomer(customer1);  // adding a customer to the bank

const bankAccount= new savingsAccount("789004793641", 709040, 0.03); // creating a new savings account with an initial balance of 709040 and an interest rate of 3%
customer1.addAccount(bankAccount); // adding the savings account to the customer's list of accounts
bank.addAccount(bankAccount);  // adding an account to the bank

const bankAccount2= new savingsAccount("00078343643", 5000, 0.05); // creating a new savings account with an initial balance of 5000 and an interest rate of 5%
customer1.addAccount(bankAccount2); // adding the savings account to the customer's list of accounts
bank.addAccount(bankAccount2);  // adding the savings account to the bank
bankAccount2.addinterest();  // adding interest to the savings account

bankAccount2.deposit(90000);  // depositing money into the account

bankAccount2.withdraw(2000);  // withdrawing money from the account

console.log(`Account Balance of my savings account: ${bankAccount2.balance}`)  // checking the balance of the savings account

console.log(`The Bank name is ${Bank.getBankName()}`)  // getting the name of the bank

//Testing polymorphism with the accounttype method in the savingsAccount and currentAccount classes
const bankAccount3= new savingsAccount("205555498", 1000, 0.03); // creating a new savings account to try out polymorphism, this account will be added to the second customer
const bankAccount4= new currentAccount("904438292", 5500, 4300); // creating a new current account to try out polymorphism, this account will be added to the second customer
console.log(bankAccount3.accounttype()); // checking the type of account
console.log(bankAccount4.accounttype()); // checking the type of account


const customer2 = new Customer("C45642","samuel"); // creating a new customer
bank.addCustomer(customer2);  // adding the customer to the bank
customer2.addAccount(bankAccount3); // adding the savings account to the customer's list of accounts
bank.addAccount(bankAccount3);  // adding the savings account to the bank


//to get the account number of the savings account using the getter method
console.log(`Account number: ${bankAccount3.accountNumber}`)  // checking the account number of the savings account

## Title: A Bank Management System

**Description:**  
The system is designed to help the bank manage customer accounts, keep track of customers and their accounts type, and enable customers to deposit,withdraw money and check their account balance.

**Features Available:**
- Customers can withdraw their money
- Customers can deposit money
- Customers can check their account balance
- The system can add accounts to the bank
- Secure account data using private fields
- Demonstrate polymorphism with account types 
- Create multiple account types:
    - Savings Account
    - Current Account
- Add interest to savings accounts
- Simulate overdraft for current accounts
---

# Task A
**Private Attributes**
Sensitive data is now hidden using private fields. In UML, private attributes are represented with a - (minus sign).
```- #accountNumber : String
- #balance : Number
``
These attributes cannot be accessed directly outside the class. Getters (Controlled Access). Getters are added to allow safe access to private attributes.

```+ get balance() : Number
+ get accountNumber() : String
```

- These appear as public methods (+) in UML.

**Inheritance**
The system uses inheritance to extend a base class.

- SavingsAccount inherits from Account
- CurrentAccount inherits from Account

Subclasses override methods from the parent class to provide specific behavior.

*Example:*
- accounttype() is defined in Account
- Overridden in:
- SavingsAccount
- CurrentAccount

# Task B

**Encapsulation**
- #balance and #accountNumber are private
- Access is controlled using getters and methods
```
get balance(){
    return this.#balance;
}
```
**Abstraction**
- Account is an abstract class
- It cannot be instantiated directly
```
if (this.constructor === Account) {
    throw new Error("Cannot instantiate an abstract class");
}
```

**Inheritance**
```savingsAccount ``` and ```currentAccount``` extend Account

**Polymorphism**
```accounttype()``` behaves differently for each account type
```console.log(bankAccount3.accounttype())```; // Savings
```console.log(bankAccount4.accounttype())```; // Current


**Link to the updated UML Diagram:**  
[View Tolueen's Bank updated UML Diagram](https://drive.google.com/file/d/1gLbqch5p7dJDL91uZX7Z-NU7Ri5IOrsT/view?usp=sharing)
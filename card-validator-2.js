//My card validator Application


// This handles user interactions and calls the card validation logic
class cardValidator { 
    constructor(){
        this.pattern = {// regular expression pattern to validate a 16-digit card number
            Visa: /^\d{16}$/,
            MasterCard: /^\d{16}$/,
            AmericanExpress: /^\d{15}$/,
        };
    }
   
    validateCardNumber(cardNumber, cardType){

        cardType = cardType.toLowerCase(); // Convert card type to lowercase for case-insensitive comparison

        if (cardType === "visa" && this.pattern.Visa.test(cardNumber)){
            return "Visa card is authenticated";      
        }
        else if (cardType === "mastercard" && this.pattern.MasterCard.test(cardNumber)){
            return "MasterCard is authenticated";             
        }
        else if (cardType === "americanexpress" && this.pattern.AmericanExpress.test(cardNumber)){
            return "American Express card is authenticated";             
        }  
        else{
            return "Invalid card number or card type. Please try again.";
        }
    }
}


class CardApp extends cardValidator {
    constructor() {
        super(); // Calls the parent class constructor

    }

    // Displays welcome message
    welcomeMessage() {
        console.log("Welcome to the Tolueen's Card Validator App!");
        alert("Welcome to the Tolueen's Card Validator App!");
    }

    // Prompts user for card number
    get cardNumber() {
        return prompt("Please enter your card number (16 digits maximum):");
    }

    // Prompts user for card type
    get cardType() {
        return prompt("Please enter your card type (Visa, MasterCard, AmericanExpress):");
    }

    // Starts the application
    start() {
        this.welcomeMessage();

        const userCardNumber = this.cardNumber;
        const userCardType = this.cardType;

        // Validate card details
        const validationResult = this.validateCardNumber(userCardNumber, userCardType);

        console.log(validationResult);
        alert(validationResult);
    }
}

const app = new CardApp();
app.start();
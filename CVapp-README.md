# Card Validator App

A simple JavaScript-based card validation application that checks if a card number is valid based on its type (Visa, MasterCard, or American Express).

---

## Features

- Validates card numbers using regular expressions  
- Supports multiple card types:
  - Visa
  - MasterCard
  - American Express  
- Case-insensitive card type input  
- Interactive user prompts using `prompt()` and `alert()`  
- Object-Oriented Programming (OOP) structure using classes and inheritance  

---

## How It Works

The app:

1. Welcomes the user  
2. Prompts for card number  
3. Prompts for card type  
4. Validates the input using predefined patterns  
5. Displays the result  

---

## Project Structure

### `cardValidator`
- Contains validation logic  
- Stores regex patterns for each card type  

### `CardApp extends cardValidator`
- Handles user interaction  
- Calls validation methods from parent class  
- Runs the application  

---

## How to Run

### Option 1: Google Chrome Console (Recommended)

1. Copy the code into a `.js` file or browser console  
2. Open Chrome  
3. Open Developer Tools:  

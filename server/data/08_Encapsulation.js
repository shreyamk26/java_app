// server/data/08_Encapsulation.js

module.exports = {
  title: "8. Encapsulation & Access Modifiers",
  category: "OOP",
  difficulty: "Hard",
  companyTags: ["Security", "Best Practices", "System Design"],
  description: `
### The Bank Vault (Data Hiding)
Imagine you are building a banking app. If your \`BankAccount\` class has a variable called \`public double balance\`, any other programmer on your team could accidentally write \`myAccount.balance = -50000;\` and bankrupt your users.

**Encapsulation** is the act of putting a protective steel vault around your data. It bundles the data (variables) and the code that acts on the data (methods) into a single unit, restricting direct access from the outside.

![Bank Vault](https://images.unsplash.com/photo-1614028674026-a65e31bfd27c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)

### The 4 Access Modifiers (Interview Essential)
Java has 4 strict security levels. Interviewers will frequently ask you to explain the difference between them:
1. **\`private\`**: The strictest. The variable/method can ONLY be seen and used inside the exact same class it was created in.
2. **\`default\` (No keyword)**: If you don't write a keyword, it is "Package-Private". It can be seen by any class inside the same folder (package), but is invisible to the rest of the project.
3. **\`protected\`**: Can be seen by classes in the same folder, AND by any Child classes (Subclasses) even if they are in different folders.
4. **\`public\`**: The Wild West. Anyone, anywhere, can see and modify it.

### How to Encapsulate Properly
1. **Make Variables \`private\`:** Lock the data in the vault.
2. **Provide Public Getters & Setters:** Build controlled "doors" (methods) to interact with the vault. 

**Why is this so powerful?** * **Data Validation:** In a \`setBalance(double amount)\` method, you can write an \`if\` statement that says, *"If amount is less than 0, reject the transaction!"* You cannot do that if the variable is public.
* **Read-Only Data:** If you create a \`private String accountNumber\`, provide a \`getAccountNumber()\` method, but DO NOT provide a setter method... congratulations! You just made that variable permanently Read-Only to the outside world!
  `,
  starterCode: `class BankAccount {
    // 1. Locked in the vault!
    private String accountNumber;
    private double balance;

    // 2. Constructor sets the initial state
    public BankAccount(String accNum, double startingBalance) {
        this.accountNumber = accNum;
        this.balance = startingBalance;
    }

    // 3. GETTERS (The controlled windows to look at the data)
    public double getBalance() {
        return this.balance;
    }
    
    // Notice there is NO setAccountNumber() method. 
    // The account number is now securely Read-Only!
    public String getAccountNumber() {
        return this.accountNumber;
    }

    // 4. SETTERS (The controlled doors to change the data)
    public void deposit(double amount) {
        // Data Validation! We block negative deposits.
        if (amount > 0) {
            this.balance += amount;
            System.out.println("Deposited: $" + amount);
        } else {
            System.out.println("Transaction Failed: Invalid deposit amount!");
        }
    }
}

public class Main {
    public static void main(String[] args) {
        BankAccount account = new BankAccount("USA-12345", 1000.0);
        
        // account.balance = 50000; // ERROR! Cannot touch private data directly!
        
        account.deposit(500); // Success
        account.deposit(-200); // Blocked by our Encapsulation logic!
        
        System.out.println("Final Balance: $" + account.getBalance());
    }
}`,
  quiz: [
    {
      question: "What is the main goal of Encapsulation?",
      options: ["To make the code compile faster", "To protect the internal state of an object from unauthorized or accidental changes", "To allow multiple classes to inherit from each other", "To delete unused variables"],
      correctAnswerIndex: 1,
      explanation: "By making variables private and forcing other code to use Getter/Setter methods, you protect your data from being corrupted or bypassed."
    },
    {
      question: "If you want a class variable to be 'Read-Only' to the outside world, how do you set it up?",
      options: ["Make the variable 'public' and the class 'private'", "Make the variable 'private', provide a Getter method, and DO NOT provide a Setter method", "Use the 'readonly' keyword", "Make the variable 'protected'"],
      correctAnswerIndex: 1,
      explanation: "By making it private, the outside world cannot change it directly. By only providing a Getter (and no Setter), they can look at the data, but have absolutely no way to alter it."
    },
    {
      question: "Which access modifier allows a variable to be accessed by classes in the same package, AND by subclasses located in completely different packages?",
      options: ["private", "public", "default (no keyword)", "protected"],
      correctAnswerIndex: 3,
      explanation: "The 'protected' modifier is specifically designed for Inheritance. It acts like 'default' (package-private), but grants an extra VIP pass to any child classes extending it."
    }
  ]
};
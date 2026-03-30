// server/data/06_Methods.js

module.exports = {
  title: "6. Methods, Scope & Pass-by-Value",
  category: "Core Java",
  difficulty: "Medium",
  companyTags: ["Clean Code", "Architecture", "Interview Prep", "Scope"],
  description: `
### The Microwave Buttons
Imagine a microwave. You don't have to program the exact radiation frequency every time you want popcorn. You just press the "Popcorn" button, and a pre-written set of instructions runs. 

In Java, **Methods are those buttons.** They are blocks of reusable code. If you find yourself copying and pasting the exact same code in three different places, you should wrap it in a Method!

### The Anatomy of a Method
\`\`\`java
public static int addNumbers(int a, int b) {
    return a + b;
}
\`\`\`
* \`public static\`: The access modifiers (who can use this button, and how).
* \`int\`: The **Return Type**. This is a strict rule saying: "When this method finishes, it MUST hand back a whole number." *(Note: If a method just prints something and hands nothing back, use \`void\`)*.
* \`addNumbers\`: The name of the method (Always use camelCase!).
* \`(int a, int b)\`: The **Parameters**. To use this method, you are forced to provide two integer ingredients.

### Method Overloading
Java is smart. You can have multiple methods with the *exact same name*, as long as they require different ingredients! For example, \`add(int a, int b)\` and \`add(double a, double b)\`. Java automatically looks at what you pass in and runs the correct version.

### Variable Scope (Life and Death)
Variables have a strict lifespan based on where they are created. If you create an \`int x\` inside a method, it is **born** when the method starts, and it **dies** the exact millisecond the method finishes. You cannot access \`x\` from another method. This is called "Block Scope".

### 🚨 INTERVIEW TRAP: Pass-by-Value
Does Java use Pass-by-Value or Pass-by-Reference? **Answer: Java is STRICTLY Pass-by-Value.**
When you pass a variable to a method, Java makes a **photocopy** of the data and hands the copy to the method. 

* **Primitives (int, double):** It passes a copy of the number. If the method changes the number, your original variable does NOT change.
* **Objects & Arrays:** It passes a copy of the *remote control* (the reference). If the method uses the remote control to change the TV channel (modifies the array), your original array **WILL** change, because both remotes point to the same TV in the Heap!
  `,
  starterCode: `public class Main {
    
    // 1. STANDARD METHOD
    public static void greet(String name) {
        System.out.println("Hello, " + name + "!");
    }

    // 2. PASS-BY-VALUE WITH PRIMITIVES (The Photocopy)
    public static void tryToChangeNumber(int x) {
        x = 99; // Only changes the local photocopy!
    }

    // 3. PASS-BY-VALUE WITH ARRAYS (The Copied Remote Control)
    public static void tryToChangeArray(int[] arr) {
        arr[0] = 99; // Uses the copied remote to change the ACTUAL TV in the Heap!
    }

    public static void main(String[] args) {
        greet("Java Engineer");
        
        // Testing Primitive Pass-by-Value
        int myNum = 10;
        tryToChangeNumber(myNum);
        System.out.println("myNum is still: " + myNum); // Prints 10!
        
        // Testing Array Pass-by-Value
        int[] myScores = {10, 20, 30};
        tryToChangeArray(myScores);
        System.out.println("First score is now: " + myScores[0]); // Prints 99!
    }
}`,
  quiz: [
    {
      question: "If a method performs an action (like printing to the screen) but does NOT return any data back to the rest of the program, what must its return type be?",
      options: ["null", "String", "empty", "void"],
      correctAnswerIndex: 3,
      explanation: "The 'void' keyword literally translates to 'nothing'. It tells Java that this method will do its job, but will hand absolutely nothing back when it is done."
    },
    {
      question: "What is 'Method Overloading'?",
      options: ["Writing a method that is too long and crashes the system", "Having multiple methods with the exact same name, but different parameter lists", "Putting a method inside another method", "Calling a method an infinite amount of times"],
      correctAnswerIndex: 1,
      explanation: "Method Overloading allows you to use the same logical name (like 'calculateArea') for different scenarios, as long as the inputs (like calculating a circle vs a square) are different."
    },
    {
      question: "You have an 'int age = 20;'. You pass it to a method that does 'age = 50;'. When the method finishes, what is the value of your original 'age' variable?",
      options: ["50", "It crashes", "20", "0"],
      correctAnswerIndex: 2,
      explanation: "Because Java is strictly Pass-by-Value, it passed a PHOTOCOPY of the number 20 to the method. The method changed its photocopy to 50, but your original variable remains totally untouched."
    }
  ]
};
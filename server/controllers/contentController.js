// // server/controllers/contentController.js
// const Content = require('../models/Content');

// exports.getAllContent = async (req, res) => {
//   try {
//     const contents = await Content.find();
//     res.status(200).json(contents);
//   } catch (error) {
//     res.status(500).json({ message: 'Error fetching content', error: error.message });
//   }
// };

// exports.seedDatabase = async (req, res) => {
//   try {
//     // Clear out old data
//     await Content.deleteMany({});

//     const fullCurriculum = [
//       // --- CORE JAVA ---
//       {
//         title: "1. Environment Setup & Syntax",
//         category: "Core Java",
//         difficulty: "Easy",
//         companyTags: ["Fundamentals"],
//         description: "### The Kitchen and the Recipe\nBefore you cook, you need a kitchen. In Java, your kitchen is the **JDK (Java Development Kit)**, which contains all the tools needed to understand your code. Your stove is your **IDE** (like IntelliJ or VS Code).\n\n![Developer Workspace](https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)\n\nEvery Java program must exist inside a `class` and start at the `main` method. Every instruction must end with a semicolon `;`.",
//         starterCode: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Java World!\");\n    }\n}",
//         quiz: [{ question: "What is the entry point of a Java application?", options: ["class", "System.out.println", "main() method", "JDK"], correctAnswerIndex: 2, explanation: "Java automatically looks for the main() method to start executing your code." }]
//       },
//       {
//         title: "2. Variables & Data Types",
//         category: "Core Java",
//         difficulty: "Easy",
//         companyTags: ["Memory"],
//         description: "### The Tupperware Containers\nVariables are labeled Tupperware containers in your computer's memory. Java is strict: you must tell it *exactly* what type of data goes in the container.\n* **int:** Whole numbers\n* **double:** Decimals\n* **boolean:** True/False\n* **String:** Text",
//         starterCode: "public class Main {\n    public static void main(String[] args) {\n        int myAge = 25;\n        System.out.println(\"My age is: \" + myAge);\n    }\n}",
//         quiz: [{ question: "Which data type is best for currency ($10.50)?", options: ["int", "boolean", "String", "double"], correctAnswerIndex: 3, explanation: "Double handles high-precision decimals, perfect for money." }]
//       },
//       {
//         title: "3. Control Flow (If-Else & Switch)",
//         category: "Core Java",
//         difficulty: "Easy",
//         companyTags: ["Logic"],
//         description: "### The Train Tracks\nNormally, code runs straight down. Control flow creates forks in the road.\n\n![Train Switch](https://images.unsplash.com/photo-1496055401924-5e7fdc885742?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)\n\nUse `if-else` when you have a specific condition. Use `switch` when checking one variable against many specific values.",
//         starterCode: "public class Main {\n    public static void main(String[] args) {\n        int score = 85;\n        if (score > 50) { System.out.println(\"Pass\"); }\n    }\n}",
//         quiz: [{ question: "When is 'switch' better than 'if-else'?", options: ["Comparing true/false", "Checking one variable against exact values (like days of week)", "Math operations", "Never"], correctAnswerIndex: 1, explanation: "Switch is much cleaner to read when checking one specific variable against exact matches." }]
//       },
//       {
//         title: "4. Loops & Iteration",
//         category: "Core Java",
//         difficulty: "Easy",
//         companyTags: ["Iteration"],
//         description: "### The Traffic Circle\nLoops automate repetitive tasks.\n* **for loop:** Used when you know *exactly* how many times to repeat.\n* **while loop:** Used when repeating *until* a condition changes.",
//         starterCode: "public class Main {\n    public static void main(String[] args) {\n        for(int i=0; i<5; i++) { System.out.println(i); }\n    }\n}",
//         quiz: [{ question: "Which loop has a built-in counter?", options: ["while", "do-while", "for", "infinite"], correctAnswerIndex: 2, explanation: "A 'for' loop initializes a counter, checks a condition, and increments all in one line." }]
//       },
//       {
//         title: "5. Arrays & Strings",
//         category: "Core Java",
//         difficulty: "Medium",
//         companyTags: ["Data Structures"],
//         description: "### The Egg Carton\nAn **Array** is like an egg carton. It holds multiple items of the *same type*, but its size is permanently fixed. A **String** is secretly just an array of characters glued together!",
//         starterCode: "public class Main {\n    public static void main(String[] args) {\n        int[] numbers = {1, 2, 3};\n    }\n}",
//         quiz: [{ question: "What is the index of the first element in an array?", options: ["1", "0", "-1", "Depends"], correctAnswerIndex: 1, explanation: "Java arrays are zero-indexed, meaning counting starts at 0." }]
//       },
//       {
//         title: "6. Methods & Functions",
//         category: "Core Java",
//         difficulty: "Medium",
//         companyTags: ["Clean Code"],
//         description: "### The Microwave Buttons\nMethods are reusable blocks of code. Instead of writing the math to calculate a mortgage 10 times, you write it once in a method, and just 'press the button' whenever you need it.",
//         starterCode: "public class Main {\n    static void sayHi() { System.out.println(\"Hi\"); }\n    public static void main(String[] args) { sayHi(); }\n}",
//         quiz: [{ question: "What does 'void' mean in a method?", options: ["Broken", "Returns no data", "Takes no inputs", "Runs forever"], correctAnswerIndex: 1, explanation: "Void means the method performs an action but doesn't hand any data back to you." }]
//       },

//       // --- OOP ---
//       {
//         title: "7. Classes & Objects",
//         category: "OOP",
//         difficulty: "Medium",
//         companyTags: ["Architecture"],
//         description: "### The Blueprint and the House\n* **Class:** The architectural blueprint (defines what it has and does).\n* **Object:** The actual physical house built from the blueprint using the `new` keyword.\n\n![House Blueprints](https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)",
//         starterCode: "class Car { String color; }\npublic class Main {\n    public static void main(String[] args) { Car myCar = new Car(); }\n}",
//         quiz: [{ question: "Which keyword creates an Object?", options: ["create", "build", "new", "object"], correctAnswerIndex: 2, explanation: "The 'new' keyword allocates memory in the Heap for your object." }]
//       },
//       {
//         title: "8. Encapsulation",
//         category: "OOP",
//         difficulty: "Hard",
//         companyTags: ["Security"],
//         description: "### The Vault\nEncapsulation means locking variables inside a vault by making them `private`, and only allowing access through `public getter and setter` methods.",
//         starterCode: "class Bank { private int money; }\npublic class Main { public static void main(String[] args){} }",
//         quiz: [{ question: "Why make variables private?", options: ["Make code faster", "Hide from compiler", "Prevent outside code from directly breaking data", "Required by Java"], correctAnswerIndex: 2, explanation: "Private prevents other developers from accidentally setting your variables to invalid data (like negative bank balances)." }]
//       },
//       {
//         title: "9. Inheritance",
//         category: "OOP",
//         difficulty: "Hard",
//         companyTags: ["Code Reuse"],
//         description: "### The Family Tree\nInheritance uses the `extends` keyword so a child class gets all the variables/methods of a parent class. A Dog automatically knows how to `eat()` if it extends Animal.",
//         starterCode: "class Animal { void eat(){} }\nclass Dog extends Animal {}\npublic class Main { public static void main(String[] args){} }",
//         quiz: [{ question: "What keyword is used for inheritance?", options: ["inherits", "extends", "implements", "super"], correctAnswerIndex: 1, explanation: "You use 'extends' to inherit from another class." }]
//       },
//       {
//         title: "10. Polymorphism",
//         category: "OOP",
//         difficulty: "Hard",
//         companyTags: ["Architecture"],
//         description: "### Shapeshifting\nPolymorphism means 'many forms'. A child class can **override** a parent's method to act specifically for itself (A Dog overrides Animal's 'makeSound' to 'Bark').",
//         starterCode: "class Animal { void sound(){ System.out.println(\"?\"); } }\nclass Dog extends Animal { void sound(){ System.out.println(\"Bark\"); } }",
//         quiz: [{ question: "What is method overriding?", options: ["Deleting a method", "A child class rewriting a parent's method", "Making code run faster", "Hiding a method"], correctAnswerIndex: 1, explanation: "Overriding allows a child to have its own custom behavior for an inherited action." }]
//       },
//       {
//         title: "11. Interfaces",
//         category: "OOP",
//         difficulty: "Medium",
//         companyTags: ["Design"],
//         description: "### The Legal Contract\nAn Interface is a pure contract. If your class `implements Drivable`, it is legally forced to write a `drive()` method. It keeps large codebases consistent.",
//         starterCode: "interface Drivable { void drive(); }\nclass Car implements Drivable { public void drive(){} }",
//         quiz: [{ question: "Can a class implement multiple interfaces?", options: ["Yes", "No", "Only abstract classes", "Only in same package"], correctAnswerIndex: 0, explanation: "While a class can only 'extend' one parent class, it can 'implement' unlimited interfaces!" }]
//       },

//       // --- ADVANCED JAVA ---
//       {
//         title: "12. Exception Handling",
//         category: "Advanced Java",
//         difficulty: "Medium",
//         companyTags: ["Robustness"],
//         description: "### The Airbags\nWhen code crashes, Java throws an **Exception**. `try/catch` blocks are the airbags. They catch the crash and keep the program running smoothly.",
//         starterCode: "public class Main {\n    public static void main(String[] args) {\n        try { int x = 10/0; } catch(Exception e) { System.out.println(\"Caught!\"); }\n    }\n}",
//         quiz: [{ question: "Which block ALWAYS runs, even if no crash happens?", options: ["try", "catch", "finally", "error"], correctAnswerIndex: 2, explanation: "The 'finally' block is guaranteed to run, making it perfect for closing files." }]
//       },
//       {
//         title: "13. Collections Framework",
//         category: "Advanced Java",
//         difficulty: "Hard",
//         companyTags: ["Data Structures"],
//         description: "### The Smart Storage\n* **ArrayList:** A magical shopping cart that grows automatically.\n* **HashMap:** A digital dictionary mapping Keys to Values.\n\n![Library Catalog](https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)",
//         starterCode: "import java.util.HashMap;\npublic class Main {\n    public static void main(String[] args) { HashMap<String, String> map = new HashMap<>(); }\n}",
//         quiz: [{ question: "Which Collection stores data in Key-Value pairs?", options: ["ArrayList", "HashSet", "HashMap", "LinkedList"], correctAnswerIndex: 2, explanation: "HashMaps map unique Keys to specific Values." }]
//       },
//       {
//         title: "14. Multithreading",
//         category: "Advanced Java",
//         difficulty: "Expert",
//         companyTags: ["Performance"],
//         description: "### The Kitchen Brigade\nInstead of one chef cooking step-by-step, Multithreading hires 3 chefs to cook simultaneously. It allows Java to do multiple things at the exact same time.",
//         starterCode: "class Task extends Thread { public void run(){} }\npublic class Main { public static void main(String[] args){} }",
//         quiz: [{ question: "What is the main benefit of Multithreading?", options: ["Shorter code", "Running tasks concurrently to maximize CPU", "Fixes bugs", "Uses less RAM"], correctAnswerIndex: 1, explanation: "Multithreading prevents the app from freezing by doing heavy math in the background." }]
//       },
//       {
//         title: "15. Generics",
//         category: "Advanced Java",
//         difficulty: "Expert",
//         companyTags: ["Type Safety"],
//         description: "### Universal Adapters\nGenerics (`<T>`) allow you to write one piece of code (like a sorting algorithm) that safely works with Integers, Strings, or custom Objects.",
//         starterCode: "public class Main {\n    public static void main(String[] args) {}\n}",
//         quiz: [{ question: "What error do Generics prevent?", options: ["Syntax errors", "OutOfMemory", "ClassCastExceptions at runtime", "Infinite loops"], correctAnswerIndex: 2, explanation: "Generics force the compiler to check data types before running, preventing crash conversions." }]
//       }
//     ];

//     await Content.insertMany(fullCurriculum);
//     res.status(201).json({ message: "✅ Full 15-Module Curriculum seeded successfully!" });
//   } catch (error) {
//     res.status(500).json({ message: 'Error seeding database', error: error.message });
//   }
// };










// server/controllers/contentController.js
const Content = require('../models/Content');

// 1. IMPORT YOUR NEW MODULAR DATA FOLDER HERE!
const masterCurriculum = require('../data/index'); 

exports.getAllContent = async (req, res) => {
  try {
    const contents = await Content.find();
    res.status(200).json(contents);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching content', error: error.message });
  }
};

exports.seedDatabase = async (req, res) => {
  try {
    // 2. Delete the old database entries
    await Content.deleteMany({});

    // 3. Insert the newly imported data from your separate data files!
    await Content.insertMany(masterCurriculum);
    
    // 4. Send the NEW success message!
    res.status(201).json({ 
      message: "✅ Database seeded successfully using separated module files!",
      totalLoaded: masterCurriculum.length
    });
  } catch (error) {
    res.status(500).json({ message: 'Error seeding database', error: error.message });
  }
};
// server/data/01_EnvironmentSetup.js

module.exports = {
  title: "1. Environment Setup & The JVM Architecture",
  category: "Core Java",
  difficulty: "Easy",
  companyTags: ["Fundamentals", "Architecture", "Interview Prep"],
  description: `
### The Kitchen Analogy (JDK vs. JRE vs. JVM)
Most tutorials skip *how* Java actually runs. If you want to crack technical interviews, you must understand the Java environment. Before you can cook a meal, you need a kitchen, appliances, and a recipe. 

* **JDK (Java Development Kit) - The Whole Kitchen:** This is the massive toolkit developers download. It contains the compiler (which turns your code into something the computer can read), debugging tools, and the JRE.
* **JRE (Java Runtime Environment) - The Stove & Ingredients:** If someone just wants to *run* a Java app (not write one), they only need the JRE. It contains the JVM and core library files.
* **JVM (Java Virtual Machine) - The Chef:** This is the heart of Java. Your computer's hardware (Windows, Mac, Linux) only speaks binary (0s and 1s). The JVM is an invisible translator that sits in your computer's RAM and translates Java code into machine code in real-time.

![Developer Workspace](https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)

### Is Java Compiled or Interpreted? (Classic Interview Question)
**Answer: Both!** Unlike C++ (which is purely compiled) or Python (which is purely interpreted), Java uses a two-step "Write Once, Run Anywhere" (WORA) process:
1. **Compilation:** You write human-readable code (\`Main.java\`). The Java Compiler (\`javac\`) translates this into an intermediate, universal language called **Bytecode** (\`Main.class\`).
2. **Interpretation & JIT:** The JVM reads this Bytecode line-by-line. 
   * *The Secret Weapon:* The JVM has a **JIT (Just-In-Time) Compiler**. If it notices you are running the exact same math loop 1,000 times, the JIT instantly compiles that chunk directly into native machine code to make the app run blazingly fast!

### Anatomy of the First Program (Word-by-Word)
Every Java program has a strict anatomical structure. Interviewers will often ask you to explain exactly what \`public static void main(String[] args)\` means.

* \`public\`: An "Access Modifier". It means the JVM (which lives outside your code) is allowed to see and enter this method.
* \`static\`: **Crucial!** It means this method belongs to the class itself, not an object. The JVM can run this method *without* having to build a physical object of the class first.
* \`void\`: The "Return Type". It means when the program finishes running, it does not hand any data back to the operating system.
* \`main\`: The name of the "front door". When the JVM wakes up, it violently searches your code for this exact word.
* \`String[] args\`: "Command Line Arguments". An array of text that allows you to pass configuration settings into your app right as it starts.

### Golden Rules & Conventions
* **Class Names:** Must be **PascalCase** (e.g., \`MyFirstProgram\`, \`ShoppingCart\`).
* **Method/Variable Names:** Must be **camelCase** (e.g., \`calculateTotal()\`, \`userAge\`).
* Every instruction must end with a semicolon \`;\`. It tells the compiler, "I am done with this thought."
  `,
  starterCode: `// Class names must be PascalCase
public class Main {
    
    // The JVM looks for this exact method signature to start the app!
    public static void main(String[] args) {
        
        // System is a built-in class.
        // out is the output stream.
        // println prints the text and moves to a new line.
        System.out.println("Hello, Java World!");
        
    }
}`,
  quiz: [
    {
      question: "Which component is responsible for providing the actual environment to execute the Java program (The 'Stove')?",
      options: ["JDK (Java Development Kit)", "JRE (Java Runtime Environment)", "The Source Code", "The Text Editor"],
      correctAnswerIndex: 1,
      explanation: "The JRE provides the libraries, JVM, and other components to run applications written in Java. (The JDK is for developing them)."
    },
    {
      question: "Why must the main method be declared as 'static'?",
      options: ["So it runs faster", "Because it cannot be changed", "So the JVM can call the method without having to instantiate (create an object of) the class first", "To hide it from other classes"],
      correctAnswerIndex: 2,
      explanation: "If main wasn't static, the JVM would have to create an Object of your Main class to run it, creating a chicken-and-egg problem."
    },
    {
      question: "What is the role of the JIT (Just-In-Time) Compiler in Java?",
      options: ["It writes the code for you", "It compiles the entire program before it runs", "It improves performance at runtime by compiling frequently executed Bytecode directly into native machine code", "It finds syntax errors while you are typing"],
      correctAnswerIndex: 2,
      explanation: "The JIT compiler monitors your code while it's running. If it sees a 'hot spot' (code that runs repeatedly), it translates it directly to hardware-level machine code to dramatically boost performance."
    }
  ]
};
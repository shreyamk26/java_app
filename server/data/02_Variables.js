// server/data/02_Variables.js

module.exports = {
  title: "2. Memory Architecture & Data Types",
  category: "Core Java",
  difficulty: "Medium",
  companyTags: ["Memory", "Basics", "Interview Prep", "Amazon"],
  description: `
### The Tupperware System (Static Typing)
Java is a **statically typed** language. Imagine your computer's memory is a giant warehouse. When you create a variable, you are bringing a Tupperware container into the warehouse. 

In dynamically typed languages (like Python or JavaScript), you can put soup in a container on Monday, and Legos in it on Tuesday. **Java does not allow this.** You must permanently label the container's exact data type before you use it, and the compiler acts as a bouncer to ensure only that specific type goes inside.

![Computer RAM](https://images.unsplash.com/photo-1544390666-857c742f92b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)

### 1. The 8 Primitive Types (The Fast Desk)
Primitives hold raw values directly in memory. Interviewers expect you to know their sizes:
* **byte:** 1 byte (Stores -128 to 127)
* **short:** 2 bytes
* **int:** 4 bytes (The default for whole numbers)
* **long:** 8 bytes (Used for massive numbers, like database IDs or timestamps. Add an 'L' at the end: \`10000000000L\`)
* **float:** 4 bytes (Standard decimal. Add an 'f' at the end: \`19.99f\`)
* **double:** 8 bytes (High-precision decimal, default for math/currency)
* **boolean:** 1 bit (\`true\` or \`false\`)
* **char:** 2 bytes (A single character wrapped in single quotes: \`'A'\`)

### 2. The Stack vs. The Heap
Java splits your memory into two distinct areas:
1. **The Stack (LIFO):** A small, blazing-fast memory area dedicated to the current thread. It stores all your Primitive variables and the execution order of your methods. When a method finishes, its Stack memory is instantly wiped clean.
2. **The Heap:** A massive, slower global storage area. **ALL Objects** (created with the \`new\` keyword) live here. 

When you write \`Player p1 = new Player();\`:
* The physical \`Player\` object is built in the **Heap**.
* The variable \`p1\` is just a "remote control" (a reference pointer) stored on the **Stack**, holding the memory address of the object in the Heap.

### 3. The String Pool (Classic Interview Trap)
Strings are so heavily used that Java created a special VIP area inside the Heap called the **String Pool** to save memory.
* If you write \`String s1 = "Java";\` and \`String s2 = "Java";\`, Java does NOT create two objects. It creates one "Java" in the pool, and points both \`s1\` and \`s2\` to the exact same memory location!
* But, if you write \`String s3 = new String("Java");\`, you force Java to bypass the pool and create a brand new, separate object in the regular Heap.

### 4. The Janitor (Garbage Collection)
In C++, you must manually delete objects from the Heap when you are done. If you forget, your app crashes from a "Memory Leak". Java has an invisible robot called the **Garbage Collector (GC)**. It constantly scans the Heap. If it finds an object that has no "remote controls" (Stack references) pointing to it anymore, it automatically incinerates it to free up RAM!
  `,
  starterCode: `public class Main {
    public static void main(String[] args) {
        // 1. PRIMITIVES (Stored on the Stack)
        int maxPlayers = 100;       // 4 bytes
        long worldPopulation = 8000000000L; // 8 bytes (Note the 'L')
        double price = 19.99;       // 8 bytes
        
        // 2. THE STRING POOL TRAP
        String a = "Hello"; 
        String b = "Hello"; 
        // a and b point to the exact SAME object in the String Pool!
        System.out.println("a == b : " + (a == b)); // Prints true
        
        String c = new String("Hello");
        // c is forced to be a brand new object in the standard Heap!
        System.out.println("a == c : " + (a == c)); // Prints false!
        
        // Always use .equals() to compare the actual text of Strings, not their memory addresses!
        System.out.println("a.equals(c) : " + a.equals(c)); // Prints true
        
        // 3. GARBAGE COLLECTION
        String disposable = "I will be deleted";
        disposable = null; // We cut the wire! The object is now unreachable.
        // The Garbage Collector will destroy the "I will be deleted" object soon.
    }
}`,
  quiz: [
    {
      question: "What is the memory size of a standard 'int' in Java?",
      options: ["1 byte (8 bits)", "2 bytes (16 bits)", "4 bytes (32 bits)", "8 bytes (64 bits)"],
      correctAnswerIndex: 2,
      explanation: "A standard 'int' takes up 4 bytes (32 bits) of memory. If you need a larger number, you must upgrade to an 8-byte 'long'."
    },
    {
      question: "Look at this code: String x = new String('Test'); String y = new String('Test'); Does (x == y) evaluate to true or false?",
      options: ["True, because they contain the exact same text.", "False, because the 'new' keyword forces Java to create two completely separate objects in the Heap with different memory addresses.", "True, because of the String Pool.", "It will cause a compile error."],
      correctAnswerIndex: 1,
      explanation: "The '==' operator checks if two references point to the exact same memory address. Because you used the 'new' keyword, two distinct objects were created, so their addresses are different!"
    },
    {
      question: "What triggers the Java Garbage Collector to delete an object from the Heap?",
      options: ["When the main() method ends", "When you call the delete() command", "When the object becomes 'unreachable' (meaning no active variables/references on the Stack are pointing to it anymore)", "When the object gets too large"],
      correctAnswerIndex: 2,
      explanation: "The JVM's Garbage Collector automatically reclaims memory by deleting objects that your program has lost all reference to, preventing memory leaks."
    }
  ]
};
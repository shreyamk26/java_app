// server/data/15_Generics.js

module.exports = {
  title: "15. Generics & Type Erasure",
  category: "Advanced Java",
  difficulty: "Expert",
  companyTags: ["Type Safety", "Architecture", "Interview Prep", "Frameworks"],
  description: `
### The Universal Power Adapter
Imagine writing a method that prints an array of \`Integers\`. Tomorrow, your boss asks you to print an array of \`Strings\`. Without Generics, you would have to write the exact same method twice!

**Generics (\`<T>\`)** allow you to write one piece of code that safely acts as a universal adapter for *any* Object type. The \`T\` stands for "Type", but you can use any letter (like \`E\` for Element, or \`K\` and \`V\` for Key/Value).

![Universal Adapter](https://images.unsplash.com/photo-1558864559-ed673ba3610b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)

### 1. The Primitive Restriction (Crucial Rule)
Generics **ONLY work with Objects** (Reference Types). You cannot write \`ArrayList<int>\`. If you want to use primitives, you must use their capitalized Wrapper Classes: \`ArrayList<Integer>\`, \`ArrayList<Double>\`, or \`ArrayList<Boolean>\`. Java will automatically convert your primitive numbers into Objects behind the scenes (a process called *Autoboxing*).

### 2. Bounded Generics (Setting Rules)
Sometimes a Universal Adapter is *too* universal. What if you build a \`Calculator\` class, but someone tries to pass a \`Dog\` object into it? 
You can restrict the Generic Type using the \`extends\` keyword!
* \`class Calculator <T extends Number>\`: This guarantees that \`T\` can be an Integer, a Double, or a Float, but the compiler will strictly block Strings or Dogs.

### 3. INTERVIEW TRAP: Type Erasure
*Question: "What happens to the \`<T>\` when you compile your Java code?"*
This is a famous interview question. The answer is **Type Erasure**. 
Java added Generics in 2004 (Java 5). To ensure older Java programs didn't break, the compiler performs a magic trick. It uses the \`<T>\` to check for errors while you are typing, but **the moment you compile the code, the JVM completely erases the \`<T>\` and replaces it with a standard \`Object\`**. 
At runtime, Generics literally do not exist in the Bytecode!
  `,
  starterCode: `// 1. A GENERIC CLASS (The Universal Box)
class Box<T> {
    private T item;
    
    public void pack(T item) { this.item = item; }
    public T unpack() { return this.item; }
}

public class Main {
    
    // 2. A BOUNDED GENERIC METHOD (Only accepts Numbers!)
    public static <T extends Number> void printDoubleValue(T number) {
        // Because we bounded it to Number, we can safely call math methods!
        System.out.println("Value: " + number.doubleValue());
    }

    public static void main(String[] args) {
        
        // Using the Generic Class with Strings
        Box<String> stringBox = new Box<>();
        stringBox.pack("Secret Message");
        System.out.println(stringBox.unpack());

        // Using the Generic Class with Integers (Must use the Wrapper class!)
        Box<Integer> intBox = new Box<>();
        intBox.pack(100);
        System.out.println(intBox.unpack());
        
        // Testing the Bounded Method
        printDoubleValue(50);      // Works with Integer
        printDoubleValue(99.99);   // Works with Double
        // printDoubleValue("Hi"); // ERROR! String is not a Number!
    }
}`,
  quiz: [
    {
      question: "Which of the following generic declarations will cause a syntax error in Java?",
      options: ["ArrayList<String> list = new ArrayList<>();", "ArrayList<int> list = new ArrayList<>();", "ArrayList<Double> list = new ArrayList<>();", "ArrayList<Boolean> list = new ArrayList<>();"],
      correctAnswerIndex: 1,
      explanation: "Generics only work with Reference Types (Objects). You cannot pass raw primitives like 'int' or 'double' into the angle brackets. You must use their Object Wrappers, like 'Integer' and 'Double'."
    },
    {
      question: "What is the purpose of Bounded Generics (e.g., <T extends Animal>)?",
      options: ["To make the code run faster at runtime", "To restrict the generic placeholder so it only accepts a specific class or its children", "To allow multiple inheritance", "To delete the object automatically"],
      correctAnswerIndex: 1,
      explanation: "Bounded Generics put a limit on the universal adapter. By saying '<T extends Animal>', you guarantee the compiler that whatever object gets passed in will definitely have Animal behaviors."
    },
    {
      question: "What does the Java compiler do with Generics during the compilation process (Type Erasure)?",
      options: ["It encrypts them", "It copies them to every class in the project", "It uses them for strict type-checking, and then completely erases them from the compiled Bytecode to maintain backward compatibility", "It converts them into separate hardcoded classes for every data type"],
      correctAnswerIndex: 2,
      explanation: "Type Erasure is Java's way of enforcing strict rules for developers writing the code, without having to change the underlying JVM runtime engine that executes the code."
    }
  ]
};
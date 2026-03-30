// server/data/11_Interfaces.js

module.exports = {
  title: "11. Abstraction & Interfaces",
  category: "OOP",
  difficulty: "Hard",
  companyTags: ["Architecture", "System Design", "Interview Prep", "Java 8+"],
  description: `
### 1. The Concept of Abstraction
Abstraction means **hiding the complex implementation details** and only showing the essential features to the user. 
Think of a TV remote. You press the "Power" button, and the TV turns on. You don't need to know the complex circuitry, infrared signals, or motherboard logic happening inside. You just need a simple interface (the button).

![TV Remote Control](https://images.unsplash.com/photo-1558089687-f282ffcbc126?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)

In Java, we achieve Abstraction using two tools: **Abstract Classes** and **Interfaces**.

### 2. Abstract Classes (The Core Identity)
An Abstract Class is a blueprint that is *intentionally unfinished*. You use the \`abstract\` keyword.
* **Rule 1:** You CANNOT create an object directly from an abstract class (\`new Animal()\` is illegal). It forces you to create a child class (like \`Dog\`) to finish the blueprint.
* **Rule 2:** It represents a strict **"IS-A"** relationship (Core Identity). A Dog *is an* Animal.
* **Rule 3:** It can have normal methods with code, AND empty \`abstract\` methods that the child is forced to write.

### 3. Interfaces (The Capability Contract)
If an Abstract Class is "What you ARE", an Interface is "What you CAN DO". 
A \`Bird\` is an Animal, but it *can* Fly. An \`Airplane\` is a Vehicle, but it also *can* Fly. They share no core identity, but they share a **capability**.
* **Rule 1:** A class can \`extend\` only ONE parent class, but it can \`implement\` **UNLIMITED** interfaces!
* **Rule 2:** By default, all variables in an interface are strictly \`public static final\` (Constants). You cannot have normal changing variables.

### 4. INTERVIEW TRAP: Java 8 Default Methods
*Question: "Can an interface have a method with actual code inside it?"*
Before Java 8, the answer was No. Today, the answer is **YES**.
If you have an interface used by 1,000 different classes, and you want to add a new method to it, you would break all 1,000 classes because they wouldn't have the code for it!
**Java 8 introduced \`default\` methods.** You can write a fully functioning method inside an interface using the \`default\` keyword, and the classes implementing it will just inherit it for free without breaking!
  `,
  starterCode: `// 1. THE ABSTRACT CLASS (Core Identity)
abstract class Animal {
    String name;
    public Animal(String name) { this.name = name; }
    
    // Normal method
    public void sleep() { System.out.println(name + " is sleeping. Zzz..."); }
    
    // Abstract method (Unfinished! Child MUST write this)
    public abstract void makeSound(); 
}

// 2. THE INTERFACE (Capability)
interface Flyable {
    // Variables are secretly 'public static final' constants
    int MAX_SPEED = 500; 

    // Abstract method (No body)
    void takeOff();

    // MODERN JAVA 8+: A default method with actual code!
    default void land() {
        System.out.println("Landing safely on the ground.");
    }
}

// 3. THE ULTIMATE CHILD CLASS
// It extends ONE class, but can implement MANY interfaces!
class Bird extends Animal implements Flyable {
    
    public Bird(String name) { super(name); }

    // Fulfilling the Animal Abstract Class contract
    @Override
    public void makeSound() { System.out.println("Tweet Tweet!"); }

    // Fulfilling the Flyable Interface contract
    @Override
    public void takeOff() { System.out.println(name + " flaps wings and takes off!"); }
}

public class Main {
    public static void main(String[] args) {
        Bird eagle = new Bird("Eagle");
        eagle.makeSound(); // From Abstract Class implementation
        eagle.takeOff();   // From Interface implementation
        eagle.land();      // Free inherited method from Java 8 Interface!
    }
}`,
  quiz: [
    {
      question: "Which of the following statements about Abstract Classes is TRUE?",
      options: ["You can instantiate them directly using the 'new' keyword", "They cannot contain any methods with actual code bodies", "You cannot create an object directly from an Abstract Class; it must be subclassed", "A Java class can extend multiple Abstract Classes"],
      correctAnswerIndex: 2,
      explanation: "Abstract classes are essentially 'unfinished' blueprints. The compiler physically prevents you from using 'new AbstractClass()' because the object wouldn't know how to execute its unfinished abstract methods."
    },
    {
      question: "If you declare an 'int maxSpeed = 100;' inside an Interface, how does the Java compiler actually treat it behind the scenes?",
      options: ["As a normal private variable", "As a public static final constant", "As an abstract variable", "It throws an error, interfaces cannot hold data"],
      correctAnswerIndex: 1,
      explanation: "Interfaces cannot hold 'state' (changing variables) for objects. Any variable placed in an interface is automatically made a public constant (static final) by the compiler."
    },
    {
      question: "Why were 'default' methods introduced to Interfaces in Java 8?",
      options: ["To make the code run faster", "To allow developers to add new methods to an existing interface without breaking all the older classes that already implemented it", "To replace abstract classes entirely", "To allow multiple inheritance of state"],
      correctAnswerIndex: 1,
      explanation: "Backward compatibility! If you added a standard empty method to an interface, thousands of existing classes would suddenly fail to compile. Default methods provide a fallback implementation to prevent this."
    }
  ]
};
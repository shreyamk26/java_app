// server/data/07_ClassesObjects.js

module.exports = {
  title: "7. Classes, Objects & The 'this' Keyword",
  category: "OOP",
  difficulty: "Medium",
  companyTags: ["Architecture", "System Design", "Interview Prep"],
  description: `
### Escaping the Matrix
If you write a video game with 1,000 enemies using linear code, your file will be millions of lines long. **Object-Oriented Programming (OOP)** fixes this by building virtual factories. Instead of writing code line-by-line, you build independent "things" (Objects) that talk to each other.

![Architectural Blueprint](https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)

### 1. The Class (The Blueprint)
A \`Class\` is a theoretical paper blueprint. If you write a \`Car\` class, you haven't actually built a car yet; you've just drawn the plans. The blueprint defines two things:
* **State (Attributes/Variables):** What the car *has* (e.g., color, wheels, fuel level).
* **Behavior (Methods):** What the car *does* (e.g., drive, honk, brake).

### 2. The Object & The 'new' Keyword
An \`Object\` (also called an **Instance**) is the physical thing built from the blueprint. 
When you type \`new Car()\`, you are giving a strict command to the JVM: *"Go into the Heap memory, carve out enough space for a Car, and physically build it!"* You can use one \`Car\` blueprint to build 10,000 distinct \`Car\` objects in memory. They all share the same behaviors, but can have completely different states (one is Red, one is Blue).

### 3. Constructors
How does Java know what color to paint the car when it's built? A **Constructor** is a special method that runs the exact millisecond the Object is born. 
* **Rules:** It must have the *exact same name* as the Class, and it has **NO return type** (not even \`void\`).
* **Overloading:** Just like normal methods, you can have multiple constructors! One for a default car, and one for a custom car.

### 4. INTERVIEW TRAP: The 'this' Keyword
Imagine you have a class variable named \`health\`, and a constructor that accepts a parameter also named \`health\`. 
If you write \`health = health;\`, Java gets confused. Which one is which? This is called **Variable Shadowing**.

To fix this, we use the \`this\` keyword. \`this\` translates to: *"The current object I am working on right now."* Writing \`this.health = health;\` tells Java: *"Set THIS object's internal health to the value of the parameter you just handed me."*
  `,
  starterCode: `// 1. The Blueprint
class Player {
    // Attributes (State)
    String username;
    int health;

    // 2. Default Constructor (No parameters)
    public Player() {
        this.username = "Guest";
        this.health = 100;
    }

    // 3. Parameterized Constructor
    public Player(String username, int health) {
        // Using 'this' to resolve variable shadowing!
        this.username = username;
        this.health = health; 
    }

    // Behavior (Method)
    public void displayStats() {
        System.out.println(this.username + " has " + this.health + " HP.");
    }
}

public class Main {
    public static void main(String[] args) {
        // 4. Building the physical Objects in the Heap!
        Player p1 = new Player(); // Uses default constructor
        Player p2 = new Player("ProGamer99", 250); // Uses parameterized constructor
        
        // They are independent objects with their own state!
        p1.displayStats();
        p2.displayStats();
    }
}`,
  quiz: [
    {
      question: "What is the primary difference between a Class and an Object?",
      options: ["They are the same thing", "A Class is a theoretical blueprint; an Object is the physical instance taking up memory", "An Object is the blueprint; a Class takes up memory", "Classes hold methods, Objects hold variables"],
      correctAnswerIndex: 1,
      explanation: "A Class is just code on a screen (the rules). An Object is created at runtime using the 'new' keyword and actually exists in the computer's Heap memory."
    },
    {
      question: "Which of the following is a strict rule for creating a Constructor in Java?",
      options: ["It must be declared as 'static'", "It must have a 'void' return type", "It must have the exact same name as the Class and NO return type", "It can only take one parameter"],
      correctAnswerIndex: 2,
      explanation: "Constructors are unique because they do not return data (so no return type is allowed), and they must perfectly match the Class name so the JVM knows it's the builder method."
    },
    {
      question: "What is the purpose of the 'this' keyword in Java?",
      options: ["To pause the current thread", "To create a new object", "To refer to the current object instance, often used to resolve naming conflicts between class attributes and parameters", "To refer to the parent class"],
      correctAnswerIndex: 2,
      explanation: "When a parameter name perfectly matches a class attribute name, 'this' acts as a pointer to the object's internal attribute, preventing the compiler from getting confused."
    }
  ]
};
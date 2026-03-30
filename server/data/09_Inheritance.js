// server/data/09_Inheritance.js

module.exports = {
  title: "9. Inheritance & The Diamond Problem",
  category: "OOP",
  difficulty: "Hard",
  companyTags: ["Code Reuse", "Architecture", "Interview Prep"],
  description: `
### Don't Repeat Yourself (DRY)
Imagine building a Zoo game. You need a \`Lion\`, a \`Tiger\`, and a \`Bear\`. They all need a \`health\` variable and an \`eat()\` method. Writing that exact same code three times is terrible practice.

**Inheritance** allows you to build a Parent class (Superclass), and have Child classes (Subclasses) absorb all of its traits automatically. 

![Family Tree](https://images.unsplash.com/photo-1506869640319-fea1a278e58f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)

### 1. The 'extends' Keyword (IS-A Relationship)
We create a generic \`Animal\` class that has \`health\`. Then, we write: \`class Lion extends Animal\`. 
Instantly, the Lion gets all the non-private code from Animal for free! This establishes a strict **"IS-A" relationship**. A Lion *is an* Animal. 

### 2. The 'super' Keyword & Constructor Chaining
If the \`Animal\` parent requires a name to be built, the \`Lion\` child MUST provide that name when it is created. It does this using the \`super()\` keyword, which acts as a direct telephone line to the Parent's constructor.
* **🚨 INTERVIEW RULE:** If you use \`super()\`, it **must be the very first line** inside the child's constructor. You cannot do anything else until the parent is fully built!

### 3. INTERVIEW TRAP: The Diamond Problem
*Question: "Can a Java class inherit from two different parent classes?"*
**Answer: NO.** Java strictly forbids Multiple Inheritance for classes. 

Why? Imagine a \`Robot\` class has a \`speak()\` method (beeps), and a \`Dog\` class has a \`speak()\` method (barks). If you create a \`RobotDog\` class that extends *both*, and call \`myRobotDog.speak()\`, which sound does it make? The JVM would panic. This ambiguity is called **The Diamond Problem**, and Java avoids it entirely by only allowing you to \`extend\` ONE class.

### 4. The Cosmic Superclass
Even if you don't write \`extends\`, every single class you ever create in Java secretly inherits from the master **\`Object\`** class. That is why every object in Java automatically has built-in methods like \`.toString()\` and \`.equals()\`.
  `,
  starterCode: `// 1. The Parent (Superclass)
class Employee {
    String name;
    double baseSalary;

    // Parent Constructor
    public Employee(String name) {
        this.name = name;
        this.baseSalary = 50000.0;
        System.out.println("1. Parent Employee Built: " + this.name);
    }
}

// 2. The Child (Subclass)
class Manager extends Employee {
    double bonus;

    // Child Constructor
    public Manager(String name, double bonus) {
        // We MUST build the parent first! super() calls the Employee constructor.
        // If you move this line down, the code will not compile!
        super(name); 
        
        this.bonus = bonus;
        System.out.println("2. Child Manager Built with bonus: $" + this.bonus);
    }

    public double getTotalCompensation() {
        return this.baseSalary + this.bonus; // baseSalary was inherited!
    }
}

public class Main {
    public static void main(String[] args) {
        // Watch the console carefully. The Parent is always built before the Child!
        Manager boss = new Manager("Shreya", 25000.0);
        System.out.println("Total Pay: $" + boss.getTotalCompensation());
    }
}`,
  quiz: [
    {
      question: "Which keyword is used to establish an Inheritance relationship between two classes?",
      options: ["inherits", "implements", "super", "extends"],
      correctAnswerIndex: 3,
      explanation: "The 'extends' keyword tells Java that the subclass should absorb all the non-private properties and methods of the superclass."
    },
    {
      question: "Why does Java completely forbid a class from inheriting from more than one parent class (Multiple Inheritance)?",
      options: ["It takes up too much memory", "To avoid 'The Diamond Problem', where the compiler wouldn't know which parent's method to use if they both had a method with the exact same name", "Because it is illegal in all programming languages", "It makes the code run too fast"],
      correctAnswerIndex: 1,
      explanation: "The Diamond Problem causes severe ambiguity. By restricting inheritance to a single parent, Java guarantees that there is never confusion about whose method is being inherited."
    },
    {
      question: "When using the 'super()' keyword to call a parent's constructor from inside a child's constructor, what is the absolute strictest rule you must follow?",
      options: ["It must be the very first line of code inside the child's constructor", "It must be the very last line of code", "It must be wrapped in a try-catch block", "It must pass exactly two parameters"],
      correctAnswerIndex: 0,
      explanation: "Java insists that the parent object must be fully constructed before you can start attaching child-specific data to it. Therefore, super() must always be line number one."
    }
  ]
};
// server/data/10_Polymorphism.js

module.exports = {
  title: "10. Polymorphism (Static vs. Dynamic)",
  category: "OOP",
  difficulty: "Hard",
  companyTags: ["System Design", "Scalability", "Interview Prep"],
  description: `
### The Shapeshifter
Polymorphism literally translates to "many forms." It allows you to write one piece of code that can handle completely different objects uniformly. It is the secret to building large, scalable applications.

![Chameleon](https://images.unsplash.com/photo-1538503529202-ccddab97fb1c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)

### 1. Compile-Time Polymorphism (Static)
Also known as **Method Overloading**. This happens when you have multiple methods in the exact same class with the same name, but different parameters. 
The Java compiler knows *exactly* which method to run before you even hit the play button because it looks at the arguments you provided.

### 2. Run-Time Polymorphism (Dynamic & Overriding)
This happens through Inheritance. An \`Animal\` parent class has a \`makeSound()\` method. But a \`Dog\` barks and a \`Cat\` meows! **Overriding** allows the child class to rewrite the parent's method specifically for itself.

**The Magic: Upcasting**
Because a Dog *is an* Animal, Java lets you do this:
\`Animal myPet = new Dog();\`

The variable *type* (the remote control) is \`Animal\`, but the actual physical object in the Heap memory is a \`Dog\`. If you call \`myPet.makeSound()\`, Java dynamically looks at the physical object at run-time, ignores the generic parent sound, and triggers the Dog's specific Bark! 

### 3. INTERVIEW TRAP: Downcasting & 'instanceof'
If you upcast a Dog into an Animal (\`Animal myPet = new Dog();\`), you can only press buttons that exist on the generic \`Animal\` remote control. If the Dog class has a special \`fetch()\` method, you **cannot** call \`myPet.fetch()\`. 

To fix this, you must **Downcast** the remote control back into a Dog: \`((Dog) myPet).fetch();\`
* **The Danger:** What if \`myPet\` was actually a Cat? If you try to downcast a Cat into a Dog, your entire app crashes with a \`ClassCastException\`.
* **The Solution:** Always use the \`instanceof\` keyword to check what the object truly is before downcasting!
  `,
  starterCode: `class Animal {
    public void makeSound() { System.out.println("Generic Animal Noise"); }
}

class Dog extends Animal {
    @Override 
    public void makeSound() { System.out.println("Bark!"); }
    
    public void fetch() { System.out.println("Bringing the ball back!"); }
}

class Cat extends Animal {
    @Override
    public void makeSound() { System.out.println("Meow!"); }
}

public class Main {
    // 1. STATIC POLYMORPHISM (Overloading)
    public static void printData(int x) { System.out.println("Number: " + x); }
    public static void printData(String x) { System.out.println("Text: " + x); }

    public static void main(String[] args) {
        printData("Hello"); // Compiler knows which one to use!

        // 2. DYNAMIC POLYMORPHISM & UPCASTING
        Animal[] zoo = { new Dog(), new Cat() };
        
        for (Animal pet : zoo) {
            // Java dynamically figures out which sound to make!
            pet.makeSound(); 
            
            // 3. SAFE DOWNCASTING WITH 'instanceof'
            // pet.fetch(); // ERROR! The Animal remote doesn't have a fetch button.
            
            if (pet instanceof Dog) {
                // We safely switch to the Dog remote control!
                Dog actualDog = (Dog) pet;
                actualDog.fetch();
            }
        }
    }
}`,
  quiz: [
    {
      question: "What is the primary difference between Compile-Time (Static) and Run-Time (Dynamic) Polymorphism?",
      options: ["Compile-time uses variables; Run-time uses methods", "Compile-time is achieved through Method Overloading; Run-time is achieved through Method Overriding and Inheritance", "Run-time is faster than Compile-time", "There is no difference"],
      correctAnswerIndex: 1,
      explanation: "Overloading (Static) is resolved by the compiler looking at your code. Overriding (Dynamic) is resolved by the JVM looking at the actual object in memory while the program is actively running."
    },
    {
      question: "If you write 'Animal pet = new Cat();', which concept are you demonstrating?",
      options: ["Downcasting", "Encapsulation", "Upcasting", "Method Overloading"],
      correctAnswerIndex: 2,
      explanation: "Upcasting is storing a Child object inside a Parent reference variable. It allows you to group different child objects (Dogs, Cats, Birds) into a single generic Animal array!"
    },
    {
      question: "Why do we use the 'instanceof' keyword before Downcasting an object?",
      options: ["To make the code run faster", "To safely check the actual physical type of the object in memory, preventing a ClassCastException crash", "To convert a String to an Integer", "To delete the object from memory"],
      correctAnswerIndex: 1,
      explanation: "If you blindly assume an Animal is a Dog and try to downcast it, but it's actually a Cat, the program crashes. 'instanceof' acts as a security checkpoint."
    }
  ]
};
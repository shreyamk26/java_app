// server/data/05_ArraysStrings.js

module.exports = {
  title: "5. Arrays, Strings & Immutability",
  category: "Core Java",
  difficulty: "Medium",
  companyTags: ["Data Structures", "Memory", "Interview Prep", "Strings"],
  description: `
### 1. Arrays: The Contiguous Block
An **Array** is a data structure that stores multiple items of the *exact same type*. 

When you tell Java to build an array of 5 integers, it goes into the Heap memory and finds 5 empty parking spaces that are **right next to each other** (Contiguous Memory). 
Because the spaces are strictly connected, accessing any item in an array is insanely fast—this is known in interviews as **$O(1)$ Time Complexity**.

![Egg Carton](https://images.unsplash.com/photo-1587486913049-53fc88980cfc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)

**The Two Strict Rules of Arrays:**
1. **Fixed Size:** Once you buy an egg carton that holds 12 eggs, it can **never** hold 13. To add a 13th, you literally have to buy a bigger carton and move all the eggs over.
2. **Zero-Indexed:** We start counting at \`0\`. If you have 5 items, the last item is at index \`4\`. Asking for index \`5\` crashes the program with an \`ArrayIndexOutOfBoundsException\`.

### 2. Strings: The Immutability Trap (Crucial!)
You already know that a \`String\` holds text. But under the hood, a String is secretly just an array of \`char\` (character) variables glued together.

**INTERVIEW TRAP: Strings are Immutable!**
Immutable means "cannot be changed." Once you create a String object in memory, it is locked forever. 
If you write:
\`String s = "Hello";\`
\`s = s + " World";\`
Java does **NOT** modify the original "Hello" object. Instead, it creates a brand new, separate object called "Hello World" in the Heap, and throws the old "Hello" in the trash. 

If you do this inside a loop 10,000 times, you will create 10,000 abandoned objects, choking the Garbage Collector and freezing your app!

### 3. The Solution: StringBuilder
If you need to build or modify text heavily (especially inside loops), you must use \`StringBuilder\`. It acts like a mutable (changeable) notebook. You can append text to it all day long, and it only ever uses **one** object in memory.
  `,
  starterCode: `public class Main {
    public static void main(String[] args) {
        
        // 1. ARRAYS
        // Creating an array with exactly 3 spots
        String[] heroes = new String[3]; 
        heroes[0] = "Batman";
        heroes[1] = "Superman";
        heroes[2] = "Flash";
        // heroes[3] = "Aquaman"; // ERROR! Array is full!
        
        System.out.println("First Hero: " + heroes[0]);

        // 2. THE STRING BUILDER
        // If we want to glue 100 words together, we use StringBuilder for performance
        StringBuilder notebook = new StringBuilder("Initial Text. ");
        notebook.append("Adding this without creating a new object! ");
        notebook.append("And this!");
        
        // Convert the notebook back into a standard String when we are done
        String finalResult = notebook.toString();
        System.out.println(finalResult);
        
        // 3. HANDY STRING METHODS
        String password = "   MySecret123   ";
        System.out.println("Cleaned: '" + password.trim() + "'"); // Removes side spaces
        System.out.println("Length: " + password.trim().length());
    }
}`,
  quiz: [
    {
      question: "If you create an array of size 10 (e.g., int[] nums = new int[10];), what happens if you try to assign a value to nums[10]?",
      options: ["The array automatically grows to size 11", "The program crashes with an ArrayIndexOutOfBoundsException", "It overwrites the first item", "It converts the array to a String"],
      correctAnswerIndex: 1,
      explanation: "Because arrays are zero-indexed, an array of size 10 only has valid slots from 0 to 9. Asking for slot 10 is asking for a memory address outside the array's boundaries!"
    },
    {
      question: "What does it mean when we say Java Strings are 'Immutable'?",
      options: ["They can only hold letters, not numbers", "They cannot be used in loops", "Once a String object is created in memory, its data can never be changed or modified", "They are permanently locked to the Stack"],
      correctAnswerIndex: 2,
      explanation: "Immutability means unchangeable. When you 'modify' a String, Java is actually creating a brand new String object behind the scenes and updating the reference pointer."
    },
    {
      question: "If you need to glue together 10,000 lines of text inside a loop, which class should you use to prevent performance issues?",
      options: ["String", "StringBuilder", "Array", "Scanner"],
      correctAnswerIndex: 1,
      explanation: "StringBuilder creates a single, modifiable object in memory. Using a standard String in a loop would force Java to create and abandon 10,000 separate objects, destroying performance."
    }
  ]
};
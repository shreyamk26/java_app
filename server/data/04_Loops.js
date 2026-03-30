// server/data/04_Loops.js

module.exports = {
  title: "4. Loops, Iteration & Time Complexity",
  category: "Core Java",
  difficulty: "Medium",
  companyTags: ["Iteration", "DSA Basics", "Time Complexity", "Interview Prep"],
  description: `
### The Traffic Circle
Why write the exact same line of code 1,000 times when Java can do it for you in 3 lines? Loops automate repetitive tasks.

![Race Track](https://images.unsplash.com/photo-1517524285303-d6fc683dddf8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)

### 1. The Standard 'For' Loop
Best used when you know *exactly* how many times you want to repeat something. It has three parts built into its engine:
1. **Start:** \`int i = 0;\` (Where do we begin?)
2. **Condition:** \`i < 10;\` (How long do we keep running?)
3. **Step:** \`i++\` (What do we do after every lap?)

### 2. The Modern 'For-Each' Loop (Enhanced For-Loop)
If you have an array or a list of items, you don't need to manually count indexes anymore. Modern Java uses the "For-Each" loop to easily grab every item, one by one.
* **Syntax:** \`for (String name : namesArray) { ... }\`
* **Translation:** "For each *name* inside the *namesArray*, do this..."

### 3. 'While' vs. 'Do-While'
* **While Loop:** Checks the VIP list *before* letting you in. If the condition is false immediately, the code inside **never runs**.
* **Do-While Loop:** Lets you in first, *then* checks the list. The code is guaranteed to run **at least once**, even if the condition is false!

### 4. The Emergency Exits & Labels
* **break:** Instantly destroys the loop and escapes.
* **continue:** Stops the *current* lap immediately and jumps to the starting line for the next lap.
* **Labels (Advanced):** If you are inside a loop that is inside another loop, standard \`break\` only stops the inner loop. You can use a label (e.g., \`outerLoop:\`) to break completely out of both!

### 5. INTERVIEW TRAP: Nested Loops & Time Complexity
When you put a loop inside another loop, you multiply the amount of work the computer has to do. 
If the outer loop runs 10 times, and the inner loop runs 10 times, your code just executed 100 times ($10 \\times 10 = 100$). 
In interviews, this is called **$O(N^2)$ Time Complexity**. It is notoriously slow for large amounts of data. Always ask yourself: *"Do I really need a nested loop here?"*
  `,
  starterCode: `public class Main {
    public static void main(String[] args) {
        
        // 1. THE MODERN FOR-EACH LOOP
        String[] heroes = {"Batman", "Superman", "Flash"};
        for (String hero : heroes) {
            System.out.println("Hero: " + hero);
        }
        
        System.out.println("----------");
        
        // 2. NESTED LOOPS (The O(N^2) Trap)
        // This will print 9 total times (3 outer * 3 inner)
        outerLoop: for (int i = 1; i <= 3; i++) {
            for (int j = 1; j <= 3; j++) {
                System.out.println("Outer: " + i + ", Inner: " + j);
                
                // 3. ADVANCED BREAK
                if (i == 2 && j == 2) {
                    System.out.println("Emergency Exit! Breaking BOTH loops!");
                    break outerLoop; // Kills the outer loop completely!
                }
            }
        }
    }
}`,
  quiz: [
    {
      question: "What is the primary difference between a 'while' loop and a 'do-while' loop?",
      options: ["A while loop runs infinitely, a do-while runs once", "A do-while loop is guaranteed to execute its code block at least once, even if the condition is false at the start", "A do-while loop cannot use the 'break' keyword", "There is no difference"],
      correctAnswerIndex: 1,
      explanation: "Because the 'do-while' loop puts the 'while(condition)' check at the very bottom of the code block, it executes the code first, and asks for permission later."
    },
    {
      question: "If you have an outer loop that runs 5 times, and an inner loop that runs 5 times, how many total times will the code inside the inner loop execute?",
      options: ["5", "10", "25", "125"],
      correctAnswerIndex: 2,
      explanation: "Nested loops multiply the workload. For every 1 lap of the outer loop, the inner loop must complete all 5 of its laps. 5 * 5 = 25 total executions. This is why nested loops can cause performance issues!"
    },
    {
      question: "In a modern 'For-Each' loop (e.g., for (int score : scores)), what does the variable 'score' represent?",
      options: ["The index (0, 1, 2) of the array", "The total size of the array", "A copy of the actual value of the current item in the array", "A random number"],
      correctAnswerIndex: 2,
      explanation: "The Enhanced For-Loop hides the index entirely. It just hands you the actual data (the 'score') one by one until the array is empty."
    }
  ]
};
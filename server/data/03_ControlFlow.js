// server/data/03_ControlFlow.js

module.exports = {
  title: "3. Control Flow & Advanced Logic",
  category: "Core Java",
  difficulty: "Easy",
  companyTags: ["Logic", "Clean Code", "Interview Prep"],
  description: `
### The Train Tracks of Execution
Normally, a computer reads code straight down, line by line. **Control flow** allows you to build "forks in the road" (train switches) so your program can make dynamic decisions in real-time.

![Train Switch](https://images.unsplash.com/photo-1496055401924-5e7fdc885742?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)

### 1. Short-Circuit Evaluation (Classic Interview Trap)
When using Logical Operators (\`&&\` for AND, \`||\` for OR), Java is highly optimized. It uses "Short-Circuiting" to save time:
* **\`A && B\`**: If \`A\` is \`false\`, Java already knows the whole statement is false. It **will not even look at \`B\`**. 
* **\`A || B\`**: If \`A\` is \`true\`, Java already knows the whole statement is true. It skips \`B\`.
* *Pro-Tip:* This is how we prevent crashes! If you write \`if (user != null && user.getAge() > 18)\`, Java won't crash trying to get the age of a null user, because the first check fails and short-circuits!

### 2. The Ternary Operator (The One-Line If)
Senior developers hate writing 5 lines of code for a simple True/False decision. The Ternary operator (\`? :\`) condenses an \`if-else\` statement into a single line.
* **Syntax:** \`Condition ? Value_If_True : Value_If_False;\`
* **Example:** \`String status = (score >= 50) ? "Pass" : "Fail";\`

### 3. Switch Statements (Classic vs. Modern)
If you are checking a single variable against many exact values (like checking a \`dayOfWeek\` from 1 to 7), writing 7 \`if-else\` statements is messy. A \`switch\` is much cleaner.

**The Classic Trap (Fall-through):**
In older Java, if you forget the \`break;\` keyword at the end of a switch case, Java will accidentally "fall through" and execute all the cases below it!

**Modern Java (Java 14+ Switch Expressions):**
Modern companies use the new arrow (\`->\`) syntax. It doesn't require \`break\` statements, completely eliminating the fall-through bug!
\`\`\`java
// Modern Java Switch (Clean & Bug-Free)
String dayType = switch (day) {
    case 1, 7 -> "Weekend";
    case 2, 3, 4, 5, 6 -> "Weekday";
    default -> "Invalid";
};
\`\`\`
  `,
  starterCode: `public class Main {
    public static void main(String[] args) {
        // 1. STANDARD IF-ELSE
        int health = 45;
        if (health > 50) {
            System.out.println("Status: Healthy");
        } else {
            System.out.println("Status: Weak");
        }
        
        // 2. THE TERNARY OPERATOR (Does the exact same thing as above!)
        String status = (health > 50) ? "Healthy" : "Weak";
        System.out.println("Ternary Status: " + status);
        
        // 3. CLASSIC SWITCH STATEMENT
        int dayOfWeek = 3;
        switch (dayOfWeek) {
            case 1:
                System.out.println("Monday");
                break; // Try deleting this break and see what happens!
            case 2:
                System.out.println("Tuesday");
                break;
            case 3:
                System.out.println("Wednesday");
                break;
            default:
                System.out.println("Other day");
        }
    }
}`,
  quiz: [
    {
      question: "In the expression 'if (A && B)', what happens if 'A' evaluates to false?",
      options: ["Java checks 'B' anyway just to be sure", "The program crashes", "Java short-circuits and immediately evaluates the whole expression as false without checking 'B'", "Java throws a NullPointerException"],
      correctAnswerIndex: 2,
      explanation: "This is Short-Circuit evaluation. If the first part of an AND (&&) statement is false, it's mathematically impossible for the whole statement to be true, so Java skips evaluating the second part to save CPU cycles."
    },
    {
      question: "What is the correct syntax for the Ternary Operator?",
      options: ["Condition : TrueValue ? FalseValue", "Condition ? TrueValue : FalseValue", "TrueValue ? Condition : FalseValue", "Condition -> TrueValue : FalseValue"],
      correctAnswerIndex: 1,
      explanation: "You ask a question (?), provide the value if the answer is yes, then a colon (:), and the value if the answer is no. Example: (age > 18) ? 'Adult' : 'Minor';"
    },
    {
      question: "In a classic Java switch statement, what happens if you forget to include the 'break;' keyword at the end of a matching case?",
      options: ["The code won't compile", "It runs normally and exits the switch", "It 'falls through' and executes the code in the cases immediately below it as well", "It loops infinitely"],
      correctAnswerIndex: 2,
      explanation: "This is a notorious bug called 'fall-through'. Without a break statement, Java just keeps reading downwards, executing the code belonging to other cases even if they don't match the variable!"
    }
  ]
};
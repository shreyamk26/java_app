// server/data/12_ExceptionHandling.js

module.exports = {
  title: "12. Exception Handling & Custom Errors",
  category: "Advanced Java",
  difficulty: "Hard",
  companyTags: ["Robustness", "Best Practices", "Interview Prep"],
  description: `
### The Safety Net
No matter how good of a coder you are, unexpected things happen. A database goes offline. A file gets deleted. A user types a letter instead of a number. 

When this happens, Java panics and throws an **Exception**. If you don't catch it, the application immediately crashes and dies.

![Safety Net](https://images.unsplash.com/photo-1541816738917-7cdb2d718aa3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)

### 1. Try, Catch, Finally
We use a \`try-catch\` block to act as an airbag.
* **try:** You put your "risky" code inside this block.
* **catch:** If the risky code blows up, the program *doesn't* crash. It jumps to the catch block, allowing you to print a polite error message and keep the app running.
* **finally:** This block is guaranteed to run at the very end, regardless of success or failure. It is used to safely close files or database connections.

### 2. INTERVIEW TRAP: Checked vs. Unchecked Exceptions
Interviewers will definitely ask you the difference between these two:
* **Checked Exceptions (Compile-Time):** Things outside your control (like a file missing). Java **forces** you to write a try-catch block before it will even let you click "Play". (e.g., \`IOException\`, \`SQLException\`).
* **Unchecked Exceptions (Run-Time):** These are bugs in your logic (like dividing by zero, or a \`NullPointerException\`). Java does NOT force you to catch them, but if they happen, your app will crash.

### 3. 'throw' vs. 'throws' (Know the difference!)
* **\`throw\`:** You are manually triggering an alarm. Example: \`if (age < 18) throw new Exception("Too young!");\`
* **\`throws\`:** You put this in the method signature to "pass the buck." It warns the rest of the program: *"Hey, this method might explode. I'm not handling it here, so whoever calls this method better use a try-catch!"*

### 4. Custom Exceptions
In the real world, you don't just use generic Java exceptions. If you are building a banking app, you create your own \`InsufficientFundsException\` by extending the \`Exception\` class to make your errors perfectly match your business logic.
  `,
  starterCode: `// 1. Creating a CUSTOM Exception
class InvalidAgeException extends Exception {
    public InvalidAgeException(String message) {
        super(message); // Pass the message up to the cosmic Exception class
    }
}

public class Main {
    
    // 2. USING 'throws' - Passing the buck!
    // We warn the caller that this method is dangerous.
    public static void verifyAge(int age) throws InvalidAgeException {
        if (age < 18) {
            // 3. USING 'throw' - Manually triggering the alarm!
            throw new InvalidAgeException("Access Denied: User must be 18 or older.");
        } else {
            System.out.println("Access Granted!");
        }
    }

    public static void main(String[] args) {
        System.out.println("System starting...");
        
        // Because verifyAge "throws" a checked exception, Java FORCES us to use try-catch here.
        try {
            verifyAge(16); // This will blow up!
        } catch (InvalidAgeException e) {
            // We catch our custom exception and handle it gracefully
            System.out.println("Caught an error: " + e.getMessage());
        } finally {
            System.out.println("Closing security protocols...");
        }
        
        System.out.println("System running smoothly!");
    }
}`,
  quiz: [
    {
      question: "What is the primary difference between a Checked Exception and an Unchecked Exception?",
      options: ["Checked exceptions only happen on Macs", "Java forces you to handle Checked exceptions at compile-time, but does not force you to handle Unchecked (Runtime) exceptions", "Unchecked exceptions are safer", "Checked exceptions cannot be caught"],
      correctAnswerIndex: 1,
      explanation: "Checked exceptions (like IOException) are strictly enforced by the compiler. Unchecked exceptions (like NullPointerException) usually represent logical bugs and are only discovered when the program is actually running."
    },
    {
      question: "What is the exact difference between the 'throw' keyword and the 'throws' keyword?",
      options: ["They are the exact same thing", "'throw' is used to declare an exception in a method signature, while 'throws' is used to actually trigger it inside the method", "'throw' actually triggers/creates the exception inside the method body, while 'throws' is put in the method signature to warn callers that the method might fail", "You can only use one at a time"],
      correctAnswerIndex: 2,
      explanation: "'throw new Exception()' acts like pulling a fire alarm. 'public void doWork() throws Exception' acts like a warning sign on a door saying 'Warning: Fire might happen in here'."
    },
    {
      question: "What is the purpose of the 'finally' block?",
      options: ["To try the code one more time if it fails", "To execute code absolutely no matter what happens (whether the try succeeded or failed)", "To crash the program completely", "To catch NullPointerExceptions exclusively"],
      correctAnswerIndex: 1,
      explanation: "The 'finally' block is an absolute guarantee. It runs after the try and catch blocks finish, making it the perfect place to safely close files, scanners, or database connections so memory doesn't leak."
    }
  ]
};
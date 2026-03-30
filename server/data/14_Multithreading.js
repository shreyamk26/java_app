// server/data/14_Multithreading.js

module.exports = {
  title: "14. Multithreading & Concurrency",
  category: "Advanced Java",
  difficulty: "Expert",
  companyTags: ["Performance", "Backend Systems", "Concurrency", "Interview Prep"],
  description: `
### The Kitchen Brigade
A normal Java program runs on a single "Main Thread." It is like having one chef in a kitchen trying to chop vegetables, boil pasta, and grill steak one after the other. It is slow.

**Multithreading** allows you to hire multiple chefs to cook simultaneously!

![Busy Kitchen](https://images.unsplash.com/photo-1556155092-490a1ba16284?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)

By splitting your program into multiple threads, Java can utilize the multiple cores inside your computer's CPU. While Thread A is downloading a massive file, Thread B can keep the user interface running smoothly.

### 1. INTERVIEW TRAP: 'extends Thread' vs 'implements Runnable'
There are two ways to make a thread in Java:
1. \`class MyTask extends Thread\`
2. \`class MyTask implements Runnable\`

**Which one is better?** Interviewers expect you to say **\`Runnable\`**. 
Why? Because Java only allows a class to \`extend\` ONE parent class. If you extend \`Thread\`, your class is permanently locked and cannot inherit from any other class. By using \`implements Runnable\`, you keep your inheritance options completely open!

### 2. The Danger of Concurrency (Race Conditions)
Imagine a bank account with $100. 
* Thread A (Your Phone) tries to withdraw $100.
* Thread B (Your Laptop) tries to withdraw $100 at the exact same millisecond.
If they both read the balance as $100 at the same time, the bank gives out $200 and loses money! This bug is called a **Race Condition**.

### 3. The Solution: The 'synchronized' Keyword
You need to lock the vault. By adding the \`synchronized\` keyword to a method, you tell the JVM: *"Only ONE thread is allowed inside this method at a time."* If Thread A is inside, Thread B is forced to wait outside the door until Thread A is completely finished.

### 4. start() vs run()
* **\`task.start()\`**: The correct way. It tells the JVM to magically carve out a brand new, parallel thread in memory and execute the code.
* **\`task.run()\`**: The beginner mistake. If you just call \`run()\`, it executes like a normal, boring method on the exact same Main Thread. No multithreading happens!
  `,
  starterCode: `// 1. Implementing Runnable (The Best Practice!)
class BankAccount implements Runnable {
    private int balance = 100;

    // 2. The 'synchronized' lock prevents Race Conditions!
    // Try removing 'synchronized' and running it multiple times to see the bug.
    public synchronized void withdrawMoney() {
        if (balance >= 100) {
            System.out.println(Thread.currentThread().getName() + " is withdrawing...");
            balance -= 100;
            System.out.println(Thread.currentThread().getName() + " success! Balance: $" + balance);
        } else {
            System.out.println(Thread.currentThread().getName() + " failed! Not enough money.");
        }
    }

    // The code the thread will actually execute
    @Override
    public void run() {
        withdrawMoney();
    }
}

public class Main {
    public static void main(String[] args) {
        BankAccount sharedAccount = new BankAccount();

        // 3. Create two independent threads targeting the SAME account
        Thread phoneApp = new Thread(sharedAccount, "Phone");
        Thread laptopApp = new Thread(sharedAccount, "Laptop");

        // 4. Start the race!
        phoneApp.start();
        laptopApp.start();
    }
}`,
  quiz: [
    {
      question: "In technical interviews, why is it generally recommended to use 'implements Runnable' rather than 'extends Thread'?",
      options: ["Runnable runs faster", "Because Java only supports single inheritance. Implementing Runnable leaves your class free to extend a different parent class if needed.", "Runnable uses less RAM", "You cannot use the synchronized keyword with Thread"],
      correctAnswerIndex: 1,
      explanation: "Java forbids multiple inheritance. If you extend Thread, you use up your one 'extends' allowance. Implementing the Runnable interface keeps your architecture much more flexible."
    },
    {
      question: "What does the 'synchronized' keyword do?",
      options: ["It makes threads run faster", "It synchronizes the time on the server", "It creates a lock on a method or block of code, ensuring only one thread can execute it at a time to prevent Race Conditions", "It connects the Java app to a database"],
      correctAnswerIndex: 2,
      explanation: "Synchronized acts like a lock on a bathroom door. Once one thread enters the method, all other threads must wait outside until the first thread finishes and unlocks the door."
    },
    {
      question: "What happens if you accidentally call 'myTask.run()' instead of 'myTask.start()'?",
      options: ["The code won't compile", "It creates two threads instead of one", "The code executes normally, but on the current thread instead of creating a new parallel thread", "The program crashes"],
      correctAnswerIndex: 2,
      explanation: "Calling run() directly is a very common bug. The code will work, but you won't get any parallel processing. Only start() commands the JVM to actually spawn a new thread."
    }
  ]
};
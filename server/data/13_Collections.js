// server/data/13_Collections.js

module.exports = {
  title: "13. Collections Framework & Big-O",
  category: "Advanced Java",
  difficulty: "Hard",
  companyTags: ["Google", "Data Structures", "Interviews", "Performance"],
  description: `
### The Smart Storage Warehouse
Standard Arrays are rigid. If you make an array for 10 users, and an 11th user signs up, your app crashes. Java's **Collections Framework** provides dynamic, smart data structures that grow and shrink automatically. But choosing the *wrong* collection can destroy your app's performance.

![Library Catalog](https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)

### 1. INTERVIEW DEBATE: ArrayList vs. LinkedList
* **\`ArrayList\`:** A dynamic array. Under the hood, it uses contiguous memory. 
  * **Pros:** Instantly reading data at a specific index is blazingly fast ($O(1)$ Time Complexity).
  * **Cons:** If you try to insert a new item at the *front* of the list, Java has to physically shift every single other item over by one space ($O(N)$ Time Complexity). Very slow for massive lists!
* **\`LinkedList\`:** A chain of independent nodes. Each node just holds data and a pointer to the next node.
  * **Pros:** Inserting an item at the front is instant ($O(1)$). You just update the pointer.
  * **Cons:** Reading the 10,000th item is terrible ($O(N)$). You have to start at the beginning and follow the chain one by one.

### 2. HashSet (The VIP Club)
A \`HashSet\` is a collection that **does not allow duplicates**. If you try to add "Shreya" five times, it only stores it once. 
* **How it works:** It uses a mathematical "Hash Function" to assign every item a unique ID. Checking if an item exists in a HashSet takes $O(1)$ time, making it the ultimate tool for checking duplicates in coding interviews.

### 3. HashMap (The Digital Dictionary)
A \`HashMap\` stores data in **Key-Value pairs**. You look up a "Key" (e.g., a username) to instantly find the "Value" (e.g., their profile data).
* **The Golden Rule:** Keys MUST be unique. If you put a new value using an existing key, it overwrites the old value.
* **Under the Hood:** HashMaps use an array of "buckets." The Key runs through a Hash Function to find the exact bucket. If two different keys end up in the same bucket (a **Collision**), Java secretly uses a LinkedList inside that bucket to hold both!
  `,
  starterCode: `import java.util.ArrayList;
import java.util.LinkedList;
import java.util.HashSet;
import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        
        // 1. ARRAYLIST vs LINKEDLIST
        ArrayList<String> fastToRead = new ArrayList<>();
        fastToRead.add("Apple");
        
        LinkedList<String> fastToInsert = new LinkedList<>();
        fastToInsert.addFirst("Banana"); // $O(1)$ Instant Insertion!

        // 2. HASHSET (No Duplicates!)
        HashSet<Integer> uniqueIDs = new HashSet<>();
        uniqueIDs.add(101);
        uniqueIDs.add(101); // Java silently ignores this!
        System.out.println("HashSet size: " + uniqueIDs.size()); // Prints 1

        // 3. HASHMAP (Key-Value Pairs)
        HashMap<String, Integer> userAges = new HashMap<>();
        userAges.put("Shreya", 22);
        userAges.put("John", 30);
        userAges.put("Shreya", 23); // Overwrites the old value!
        
        System.out.println("Shreya's Age: " + userAges.get("Shreya"));

        // 4. INTERVIEW TRICK: How to loop through a HashMap efficiently
        for (Map.Entry<String, Integer> entry : userAges.entrySet()) {
            System.out.println("Key: " + entry.getKey() + ", Value: " + entry.getValue());
        }
    }
}`,
  quiz: [
    {
      question: "If your application needs to constantly insert and delete data at the very beginning of a massive list, which Collection should you use?",
      options: ["ArrayList", "HashSet", "LinkedList", "HashMap"],
      correctAnswerIndex: 2,
      explanation: "A LinkedList is perfect for frequent insertions and deletions at the ends of the list because it only requires changing a single reference pointer ($O(1)$), rather than shifting thousands of elements like an ArrayList."
    },
    {
      question: "What happens if you try to put a new Key-Value pair into a HashMap, but the Key already exists?",
      options: ["The program crashes", "The HashMap stores both values under the same Key", "The new value completely overwrites the old value associated with that Key", "The new value is ignored"],
      correctAnswerIndex: 2,
      explanation: "HashMap keys must be completely unique. If you use a key that is already in the map, the HashMap replaces the old data with your new data."
    },
    {
      question: "What is the average Time Complexity for looking up an item in a HashSet or HashMap?",
      options: ["$O(N^2)$", "$O(N)$", "$O(1)$ Constant Time", "It depends on the size of the memory"],
      correctAnswerIndex: 2,
      explanation: "Because Hash Collections use mathematical hash algorithms to jump directly to the correct memory bucket, lookups are generally instant ($O(1)$), no matter if there are 10 items or 10 million items!"
    }
  ]
};
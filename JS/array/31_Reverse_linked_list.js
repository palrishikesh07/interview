//Reverse a linked list

class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
    }
    add(value) {

        const newNode = new Node(value);

        if (this.head == null) {
            this.head = newNode;
            this.tail = newNode;
            return;
        }

        let current = this.head;

        while (current.next != null) {
            current = current.next;
        }
        current.next = newNode;
        this.tail = newNode;

        //We can do with tail also
        // if(this.head != null){
        //     this.tail.next = newNode;
        //     this.tail  = newNode;
        // }

    }

    reverse() {
        let current = this.head;
        let prev = null;

        while (current != null) {
            let next = current.next;
            current.next = prev;  // Reverse the link

            prev = current;  // Move prev forward as move forward
            current = next;   // Move current forward as move forward

        }
        this.tail = this.head;   // Old head becomes the new tail
        this.head = prev;   // Previous node becomes the new head
    }

    display() {
        let current = this.head;
        while (current != null) {
            console.log(current.value)
            current = current.next;
        }
        console.log("")
    }

    findMiddle() {
        let fast = this.head;
        let slow = this.head;

        while (fast != null && fast.next != null) {
            fast = fast.next.next;
            slow = slow.next;
        }
        return slow.value;
    }

}


const list = new LinkedList();

// Insert values
list.add(10);
list.add(20);
list.add(30);
list.add(40);

// Display LinkedList
list.display();

// list.reverse();

// list.display()

console.log(list.findMiddle())
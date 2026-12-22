class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class CircularLinkedList {
    constructor() {
        this.head = null;
    }

    // Append a new node
    append(data) {
        const newNode = new Node(data);

        if (this.head === null) {
            this.head = newNode;
            newNode.next = this.head;
            return;
        }

        let current = this.head;

        while (current.next !== this.head) {
            current = current.next;
        }

        current.next = newNode;
        newNode.next = this.head;
    }

    // Traverse the list
    traverse() {
        if (this.head === null) {
            console.log("List is empty");
            return;
        }

        let current = this.head;

        do {
            console.log(current.data);
            current = current.next;
        } while (current !== this.head);
    }

    // Search a value
    search(value) {
        if (this.head === null) return false;

        let current = this.head;

        do {
            if (current.data === value) {
                return true;
            }

            current = current.next;
        } while (current !== this.head);

        return false;
    }

    // Remove a value
    remove(value) {
        if (this.head === null) return false;

        let current = this.head;
        let previous = null;

        do {
            if (current.data === value) {

                // Only one node
                if (current.next === current) {
                    this.head = null;
                    return true;
                }

                // Removing head
                if (current === this.head) {
                    let tail = this.head;

                    while (tail.next !== this.head) {
                        tail = tail.next;
                    }

                    this.head = this.head.next;
                    tail.next = this.head;

                } else {
                    previous.next = current.next;
                }

                return true;
            }

            previous = current;
            current = current.next;

        } while (current !== this.head);

        return false;
    }
}
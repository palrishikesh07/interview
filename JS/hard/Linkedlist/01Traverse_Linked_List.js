class Node{
    constructor(value){
        this.value = value;
        this.next  = null;
    }
}

class LinkedList{
    constructor(){
        this.head = null
    }

    add(value){
        const newNode = new Node(value);

        if(!this.head){
            this.head = newNode;
            return;
        }

        let current = this.head;

        while(current!= null){
            current = current.next;
        }
        current.next = newNode;
    }


    travel(){
        let current = this.head;
        while(current != null){
            console.log(current.value)
            current = current.next;
        }
    }

    findMiddle(){
        let slow = this.head;
        let fast = this.head;

        while(fast!= null && fast.next !=null){
            slow = slow.next;
            fast = fast.next.next
        }
        return slow? slow.value ? null;
    }

    reverse(){
        let prev = null
        let current = this.head;

        while(current != null){
            let next = current.next;
            current.next = prev;

            prev = current;

            current= next;
        }

        this.head = prev;
    }

}
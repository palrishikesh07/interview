class Node{
    constructor(value){
        this.value = value;
        this.next = null;
    }
}


class CircularLinkedList{
    constructor(){
        this.head = null;
        this.tail = null
        this.size = 0
    }

        // 1. Insert at end
    append(value){
        const node = new Node(value);

        if(!this.head){
            this.head = node;
            this.tail = node;
            node.next = this.head;
        }
        else{
            this.tail.next = node;
            this.tail = node;
            this.tail.next = this.head;
        }
        this.size++;
    }

     // 2. Traverse
     traverse(){
        if (!this.head) {
            console.log("List is empty");
            return;
        }

        let current = this.head;

        do{
            console.log(current.value)
            current = current.next
        }
        while(current != this.head)
     }

      // 3. Search
      search(value){
         if (!this.head) return false;

        let current = this.head;
        do{

            if(current.value == value){
                return true;
            }
            current = current.next;
        }
        while(current != this.head);

        return false;
      }

       // 4. Remove node
       remove(value){
         if (!this.head) return false;

         let current = this.head;
         let previous = this.tail;

         do{

            if(current.value == value){

                    // Only one node
                if (this.head === this.tail) {
                    this.head = null;
                    this.tail = null;
                }

                // Remove head
                else if(current == this.head){
                    this.head = this.head.next;
                    this.tail.next = this.head;
                }

                // Remove tail
                else if(current == this.tail){

                    previous.next  = this.head;
                    this.tail  = previous;
                }

                 // Remove middle node
                 else{
                    previous.next = current.next;
                 }
                     
                 this.size--;
                 return true;
    
            }


            previous = current;
            current = current.next;

         }while(current != this.head);

       }



}


const list = new CircularLinkedList();

list.append(10);
list.append(20);
list.append(30);
list.append(40);

console.log("Linked List:");
list.traverse();

console.log("Search 30:", list.search(30));

console.log("Remove 20:", list.remove(20));

console.log("After removing:");
list.traverse();
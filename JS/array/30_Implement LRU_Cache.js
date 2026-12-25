//Implement LRU Cache
// LRU (Least Recently Used) Cache means when the cache reaches its maximum capacity, remove the item that was used least recently.

// JavaScript Map is very useful because it maintains insertion order.

class LRUCache{
    constructor(capacity){
        this.capacity = capacity
        this.cache = new Map();
    }

    get(key){
        if(!this.cache.has(key)){
            return -1;
        }
        let value = this.cache.get(key);

        // Move key to the end (Most Recently Used)
        this.cache.delete(key);
        this.cache.set(key,value);

        return value;
    }

    put(key,value){
        // If key already exists, delete it
        if(this.cache.has(key)){
            this.cache.delete(key);
        }
        // If capacity is full, remove Least Recently Used
        if(this.cache.size >= this.capacity){


         //this.cache.keys()          // 1, 2, 3
         // this.cache.keys().next()  // { value: 1, done: false }

            let lruKey = this.cache.keys().next().value;

            this.cache.delete(lruKey);
        }

         // Insert as Most Recently Used
         this.cache.set(key,value);

    }
}


const lru = new LRUCache(3);

lru.put(1, 100);
lru.put(2, 200);
lru.put(3, 300);

console.log(lru.get(1)); // 100

lru.put(4, 400);

console.log(lru.get(2)); // -1
console.log(lru.get(3)); // 300
console.log(lru.get(4)); // 400
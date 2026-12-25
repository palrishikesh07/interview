// MRU Cache (Most Recently Used) in JavaScript
// MRU: Removes the most recently used item (last key).

class MRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.cache = new Map();
    }

    get(key) {
        if (!this.cache.has(key)) {
            return -1
        }
        let value = this.cache.get(key);

        // Move accessed key to the end
        this.cache.delete(key);
        this.cache.set(key, value);
        return value;
    }

    put(key, value) {
        // If key already exists, update it
        if (this.cache.has(key)) {
            this.cache.delete(key)
        }

        // If cache is full, remove MRU
        if (this.cache.size >= this.capacity) {
            let mruKey = [...this.cache.key()].pop();
            this.cache.delete(mruKey);
        }
        // Insert new key at the end

        this.cache.set(key, value)
    }
}

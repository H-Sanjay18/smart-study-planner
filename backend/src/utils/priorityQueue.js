class PriorityQueue {
  constructor(comparator = (a, b) => a < b) {
    this.heap = [];
    this.comparator = comparator;
  }

  size() { return this.heap.length; }
  isEmpty() { return this.heap.length === 0; }
  peek() { return this.heap[0]; }

  enqueue(value) {
    this.heap.push(value);
    this._bubbleUp();
  }

  dequeue() {
    if (this.isEmpty()) return null;
    const top = this.heap[0];
    const bottom = this.heap.pop();
    if (!this.isEmpty()) {
      this.heap[0] = bottom;
      this._bubbleDown();
    }
    return top;
  }

  _bubbleUp() {
    let index = this.heap.length - 1;
    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2);
      if (this.comparator(this.heap[index], this.heap[parentIndex])) {
        [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
        index = parentIndex;
      } else break;
    }
  }

  _bubbleDown() {
    let index = 0;
    while (index * 2 + 1 < this.heap.length) {
      let childIndex = index * 2 + 1;
      if (childIndex + 1 < this.heap.length && 
          this.comparator(this.heap[childIndex + 1], this.heap[childIndex])) {
        childIndex++;
      }
      if (this.comparator(this.heap[childIndex], this.heap[index])) {
        [this.heap[index], this.heap[childIndex]] = [this.heap[childIndex], this.heap[index]];
        index = childIndex;
      } else break;
    }
  }
}

module.exports = PriorityQueue;
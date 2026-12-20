class Node {
  constructor(value) {
    this.value = value; // Stores the data of the node
    this.next = null; // Stores the reference to the next node
  }
}

class LinkedList {
  constructor() {
    this.head = null; // Initially, the linked list is empty
  }

  append(value) {
    let newnode = new Node(value); // Create a new node

    // If the list is empty, make the new node the head
    if (!this.head) {
      this.head = newnode;
      return;
    }

    let currentnode = this.head; // Start traversal from the head

    // Move until the last node (whose next is null)
    while (currentnode.next) {
      currentnode = currentnode.next;
    }

    // Connect the last node to the new node
    currentnode.next = newnode;
  }

  appendHead(value) {
    let newnode = new Node(value); // Create a new node

    // If the list is empty, the new node becomes the head
    if (!this.head) {
      this.head = newnode;
      return;
    }

    let head = this.head; // Save the reference to the old head
    this.head = newnode; // Update head to point to the new node
    newnode.next = head; // Connect the new node to the old head
  }

  deleteHead(value) {
    // Delete the first node only if the list is not empty
    if (this.head) {
      let currentnode = this.head; // Save the old head
      this.head = currentnode.next; // Move head to the second node

      currentnode.next = null; // Disconnect the old head
    }
  }

  appendAtIndex(value, index) {
    let newnode = new Node(value); // Create the new node
    let count = 0; // Track the current node's index
    let currentnode = this.head; // Start at the head

    // Move to the node immediately before the target index
    while (count != index - 1) {
      currentnode = currentnode.next;
      count++;
    }

    // Connect the new node to the node currently after currentnode
    newnode.next = currentnode.next;

    // Connect currentnode to the new node
    currentnode.next = newnode;
  }

  deleteAtIndex(index) {
    let count = 0; // Track the current node's index
    let currentnode = this.head; // Start at the head

    // Move to the node immediately before the target index
    while (count != index - 1) {
      currentnode = currentnode.next;
    }

    // Skip the node at the target index
    currentnode.next = currentnode.next.next;
  }

  printlist() {
    let currentnode = this.head; // Start at the first node
    let result = ""; // Store the list as a string

    // Traverse until there are no more nodes
    while (currentnode) {
      result += currentnode.value + "->"; // Add the current value
      currentnode = currentnode.next; // Move to the next node
    }

    console.log("And here is the list", result);
  }
}

const linkedList = new LinkedList();

// Add nodes at the end
linkedList.append(10);
linkedList.append(20);
linkedList.append(30);
linkedList.append(40);
linkedList.append(50);

// Add a node at the beginning
linkedList.appendHead(90);

linkedList.printlist();

// Insert 100 at index 2
linkedList.appendAtIndex(100, 2);
linkedList.printlist();

// Delete the first node
linkedList.deleteHead();
linkedList.printlist();

// Delete the node at index 1
linkedList.deleteAtIndex(1);
linkedList.printlist();

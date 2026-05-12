class Graph {
  constructor(isDirected = false) {
    this.isDirected = isDirected;
    this.adjacencyList = new Map();
  }

  addVertex(vertex) {
    if (!this.adjacencyList.has(vertex)) {
      this.adjacencyList.set(vertex, []);
    }
  }

  addEdge(vertex1, vertex2) {
    this.addVertex(vertex1);
    this.addVertex(vertex2);

    this.adjacencyList.get(vertex1).push(vertex2);

    if (!this.isDirected) {
      this.adjacencyList.get(vertex2).push(vertex1);
    }
  }

  removeEdge(vertex1, vertex2) {
    if (this.adjacencyList.has(vertex1)) {
      this.adjacencyList.set(
        vertex1,
        this.adjacencyList.get(vertex1).filter((neighbor) => neighbor !== vertex2)
      );
    }

    if (!this.isDirected && this.adjacencyList.has(vertex2)) {
      this.adjacencyList.set(
        vertex2,
        this.adjacencyList.get(vertex2).filter((neighbor) => neighbor !== vertex1)
      );
    }
  }

  hasEdge(vertex1, vertex2) {
    return this.adjacencyList.has(vertex1) && this.adjacencyList.get(vertex1).includes(vertex2);
  }

  printGraph() {
    for (const [vertex, neighbors] of this.adjacencyList.entries()) {
      console.log(`${vertex} -> ${neighbors.join(", ")}`);
    }
  }

  dfs(startVertex) {
    if (!this.adjacencyList.has(startVertex)) {
      console.log(`Start vertex ${startVertex} does not exist in the graph.`);
      return [];
    }

    const visited = new Set();
    const order = [];

    const traverse = (vertex) => {
      visited.add(vertex);
      order.push(vertex);

      for (const neighbor of this.adjacencyList.get(vertex)) {
        if (!visited.has(neighbor)) {
          traverse(neighbor);
        }
      }
    };

    traverse(startVertex);
    console.log(`DFS: ${order.join(" -> ")}`);
    return order;
  }

  bfs(startVertex) {
    if (!this.adjacencyList.has(startVertex)) {
      console.log(`Start vertex ${startVertex} does not exist in the graph.`);
      return [];
    }

    const visited = new Set([startVertex]);
    const queue = [startVertex];
    const order = [];

    while (queue.length > 0) {
      const vertex = queue.shift();
      order.push(vertex);

      for (const neighbor of this.adjacencyList.get(vertex)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    console.log(`BFS: ${order.join(" -> ")}`);
    return order;
  }
}

module.exports = Graph;

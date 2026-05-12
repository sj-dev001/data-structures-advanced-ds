const Graph = require("./graph");

console.log("Undirected graph example");
const graph = new Graph(false);

graph.addEdge("A", "B");
graph.addEdge("A", "C");
graph.addEdge("B", "D");
graph.addEdge("C", "D");
graph.addEdge("D", "E");

graph.printGraph();
console.log("Has edge A-B:", graph.hasEdge("A", "B"));
console.log("Has edge B-A:", graph.hasEdge("B", "A"));

graph.removeEdge("A", "C");
console.log("After removing edge A-C:");
graph.printGraph();

graph.dfs("A");
graph.bfs("A");

console.log("\nDirected graph example");
const directedGraph = new Graph(true);

directedGraph.addEdge(1, 2);
directedGraph.addEdge(1, 3);
directedGraph.addEdge(2, 4);
directedGraph.addEdge(3, 4);
directedGraph.addEdge(4, 5);

directedGraph.printGraph();
directedGraph.dfs(1);
directedGraph.bfs(1);

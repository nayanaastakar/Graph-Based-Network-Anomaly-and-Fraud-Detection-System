import { buildGraphFromTransactions, DEFAULT_TRANSACTIONS } from '../utils/algorithms';
export {};
export const createGraphFromEdges = edgeList => {
  return buildGraphFromTransactions(edgeList);
};
export const mockTransactions = DEFAULT_TRANSACTIONS;
export const mockGraphData = buildGraphFromTransactions(mockTransactions);
export const getCytoscapeElements = data => {
  const nodes = data.nodes.map(node => ({
    data: {
      id: node.id,
      label: node.id,
      fullLabel: node.label,
      risk: node.risk,
      outDegree: node.outDegree,
      inDegree: node.inDegree,
      outAmount: node.outAmount,
      inAmount: node.inAmount,
      totalAmount: node.totalAmount
    }
  }));
  const edges = data.edges.map(edge => ({
    data: {
      id: edge.id,
      source: edge.source,
      target: edge.target,
      amount: edge.amount,
      label: edge.label
    }
  }));
  return [...nodes, ...edges];
};
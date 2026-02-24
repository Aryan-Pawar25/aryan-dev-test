import { useState } from 'react';
import TreeItem from './TreeView';
import KanbanBoard from './KanbanBoard';

interface TreeNode {
  id: string;
  name: string;
  children?: TreeNode[];
}

const initialData: TreeNode = {
  id: 'root',
  name: 'Project Root',
  children: [
    { id: '1', name: 'src', children: [] },
  ],
};

function App() {
  const [treeData, setTreeData] = useState<TreeNode>(initialData);

  // --- ADD NODE FUNCTION (Q1) ---
  const addNode = (parentId: string) => {
    const name = prompt("Enter Name:");
    if (!name) return;

    const newNode = { id: Date.now().toString(), name, children: [] };

    const updateTree = (node: TreeNode): TreeNode => {
      if (node.id === parentId) {
        return { ...node, children: [...(node.children || []), newNode] };
      }
      if (node.children) {
        return { ...node, children: node.children.map(updateTree) };
      }
      return node;
    };

    setTreeData(updateTree(treeData));
  };

  // --- DELETE NODE FUNCTION (Q1) ---
  const deleteNode = (id: string) => {
    if (id === 'root') return;
    const filterTree = (node: TreeNode): TreeNode | null => {
      if (node.id === id) return null;
      if (node.children) {
        return { 
          ...node, 
          children: node.children.map(filterTree).filter((n): n is TreeNode => n !== null) 
        };
      }
      return node;
    };
    const newData = filterTree(treeData);
    if (newData) setTreeData(newData);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Developer Assignment</h1>

      <div style={{ border: '1px solid #ccc', padding: '20px', marginBottom: '40px' }}>
        <h2>Q1: Tree View</h2>
        {/* Pass functions to TreeItem */}
        <TreeItem node={treeData} onAdd={addNode} onDelete={deleteNode} />
      </div>

      <div style={{ border: '1px solid #ccc', padding: '20px' }}>
        <h2>Q2: Kanban Board</h2>
        <KanbanBoard />
      </div>
    </div>
  );
}

export default App;
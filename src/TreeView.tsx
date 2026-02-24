import { useState } from 'react';
import type { TreeNode } from './types';
import { ChevronRight, ChevronDown, Plus, Trash2, Loader2, Folder } from 'lucide-react';

interface Props {
  node: TreeNode;
  onAdd: (parentId: string) => void;
  onDelete: (id: string) => void;
}

const TreeItem = ({ node, onAdd, onDelete }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleToggle = () => {
    if (!isOpen && node.children) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setIsOpen(true);
      }, 1000); // Requirement: Lazy Loading Simulation
    } else {
      setIsOpen(!isOpen); // Requirement: Expand/Collapse
    }
  };

  return (
    <div style={{ marginLeft: '20px', borderLeft: '1px solid #ddd', paddingLeft: '10px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '5px 0' }}>
        <span onClick={handleToggle} style={{ cursor: 'pointer' }}>
          {loading ? <Loader2 size={16} className="animate-spin" /> : 
           (node.children ? (isOpen ? <ChevronDown size={18}/> : <ChevronRight size={18}/>) : '•')}
        </span>
        <Folder size={18} color="#ffd43b" />
        <span>{node.name}</span>
        <button onClick={() => onAdd(node.id)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'green' }}><Plus size={16}/></button>
        <button onClick={() => onDelete(node.id)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'red' }}><Trash2 size={16}/></button>
      </div>
      {isOpen && node.children && (
        <div>
          {node.children.map(child => (
            <TreeItem key={child.id} node={child} onAdd={onAdd} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TreeItem;
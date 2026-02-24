import React, { useState } from 'react';
import { Plus, Trash2, Edit2, GripVertical } from 'lucide-react';

interface Card { id: string; title: string; }
interface BoardData { [key: string]: Card[]; }

const KanbanBoard: React.FC = () => {
  const [columns, setColumns] = useState<BoardData>({
    "Todo": [{ id: '1', title: 'Create initial project plan' }],
    "In Progress": [{ id: '2', title: 'Design landing page' }],
    "Done": [{ id: '3', title: 'Setup database schema' }]
  });

  // 1. Add Card
  const addCard = (col: string) => {
    const title = prompt("Task ka naam likhein:");
    if (!title) return;
    const newCard = { id: Date.now().toString(), title };
    setColumns({ ...columns, [col]: [...columns[col], newCard] });
  };

  // 2. Delete Card
  const deleteCard = (col: string, id: string) => {
    if (window.confirm("Kya aap is task ko delete karna chahte hain?")) {
      setColumns({ ...columns, [col]: columns[col].filter(c => c.id !== id) });
    }
  };

  // 3. Edit Card
  const editCard = (col: string, id: string) => {
    const currentTitle = columns[col].find(c => c.id === id)?.title;
    const newTitle = prompt("Edit Task:", currentTitle);
    if (!newTitle) return;
    setColumns({
      ...columns,
      [col]: columns[col].map(c => c.id === id ? { ...c, title: newTitle } : c)
    });
  };

  // 4. Drag & Drop Logic (HTML5)
  const handleDragStart = (e: React.DragEvent, cardId: string, fromCol: string) => {
    e.dataTransfer.setData("cardId", cardId);
    e.dataTransfer.setData("fromCol", fromCol);
  };

  const handleDrop = (e: React.DragEvent, toCol: string) => {
    const cardId = e.dataTransfer.getData("cardId");
    const fromCol = e.dataTransfer.getData("fromCol");

    if (fromCol === toCol) return;

    const cardToMove = columns[fromCol].find(c => c.id === cardId);
    if (cardToMove) {
      setColumns({
        ...columns,
        [fromCol]: columns[fromCol].filter(c => c.id !== cardId),
        [toCol]: [...columns[toCol], cardToMove]
      });
    }
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#f4f5f7', minHeight: '80vh', borderRadius: '12px' }}>
      <div style={{ 
        display: 'flex', 
        gap: '20px', 
        flexWrap: 'wrap', // Responsive: Mobile par niche aa jayega
        justifyContent: 'center' 
      }}>
        {Object.entries(columns).map(([colName, cards]) => (
          <div 
            key={colName}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => handleDrop(e, colName)}
            style={{ 
              background: '#ebecf0', 
              width: '300px', 
              minHeight: '400px', 
              borderRadius: '8px', 
              padding: '12px',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold' }}>{colName} ({cards.length})</h3>
              <button onClick={() => addCard(colName)} style={{ border: 'none', background: '#0079bf', color: 'white', borderRadius: '4px', cursor: 'pointer', padding: '4px 8px' }}>
                <Plus size={16} />
              </button>
            </div>

            {cards.map(card => (
              <div 
                key={card.id}
                draggable
                onDragStart={(e) => handleDragStart(e, card.id, colName)}
                style={{ 
                  background: 'white', 
                  padding: '10px', 
                  borderRadius: '4px', 
                  marginBottom: '8px', 
                  boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
                  cursor: 'grab',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <GripVertical size={14} color="#999" />
                  <span>{card.title}</span>
                </div>
                <div style={{ display: 'flex', gap: '5px' }}>
                  <Edit2 size={14} color="blue" onClick={() => editCard(colName, card.id)} style={{ cursor: 'pointer' }} />
                  <Trash2 size={14} color="red" onClick={() => deleteCard(colName, card.id)} style={{ cursor: 'pointer' }} />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default KanbanBoard;
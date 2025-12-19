import { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    if (!inputValue.trim()) return;
    setTodos([...todos, { id: Date.now(), text: inputValue, completed: false }]);
    setInputValue('');
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    // Combined the background div here
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-800 flex items-start justify-center p-4">
      
      
      <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/20">
        <h1 className="text-3xl font-extrabold mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
          TO-DO APP
        </h1>
        
        <div className="flex gap-2 mb-6 w-full">


          <input 
            type="text" 
            className="flex-1 min-w-0 border-none bg-gray-100 p-3 rounded-xl focus:ring-2 focus:ring-purple-400 outline-none transition-all" 
            placeholder="Enter todo text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTodo()} // Added: press Enter to add
          />
          <button 
            onClick={addTodo} 
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-xl font-bold hover:scale-105 active:scale-95 transition-all shadow-md"
          >
            Add
          </button>
        </div>

        <ul className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
          {todos.length === 0 && (
            <p className="text-center text-gray-400 py-4"></p>
          )}
          {todos.map(todo => (
            <li 
              key={todo.id} 
              className="flex items-center justify-between bg-white/50 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow group border border-white/40"
            >
              <div className="flex items-center gap-3">
                <input 
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="w-5 h-5 accent-purple-600 cursor-pointer"
                />
                <span 
                  className={`text-gray-800 font-medium transition-all ${todo.completed ? 'line-through text-gray-400' : ''}`}
                >
                  {todo.text}
                </span>
              </div>
              <button 
                onClick={() => deleteTodo(todo.id)} 
                className="text-red-800 hover:text-white-600 opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-red-100 rounded-lg"
              > Delete
                
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;

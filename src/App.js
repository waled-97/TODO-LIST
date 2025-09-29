import './App.css';
import TodoList from './components/TodoList/TodoList';
import { ConfigProvider } from 'antd';
import { TodosContext } from './Coontexts/TodosContext';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';


const theme = {
  token: {
    fontFamily: "Almarai",
  }
  
}
const initialTodos = [
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: 'سلام عليكم ورحمة الله',
    isCompleted: false
  },
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: 'سلام عليكم ورحمة الله',
    isCompleted: false
  },
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: 'سلام عليكم ورحمة الله',
    isCompleted: false
  }
]



function App() {
  const [todos, setTodos] = useState(initialTodos);
  return (
    <ConfigProvider theme={theme}>
      <div className="App" style={{ display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "#F5F3FF", height: "100vh", direction: "rtl", fontFamily: "Almarai" }}>
        <TodosContext.Provider value={{todos , setTodos}}>
          <TodoList />
        </TodosContext.Provider>
      </div>
    </ConfigProvider>
  );
}

export default App;

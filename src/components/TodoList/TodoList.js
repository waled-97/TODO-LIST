import React, { useEffect, useMemo } from 'react'
import { Card } from 'antd';
import TodolistS from './TodoList.css'
import { Typography, Radio, Button } from 'antd';
import { Divider } from 'antd';
import Todo from '../Todo/Todo';
import { Col, Row } from 'antd';
import { Input } from 'antd';
import { useState } from 'react';
import { useContext } from 'react';
import { TodosContext } from '../../Coontexts/TodosContext';
import { v4 as uuidv4 } from 'uuid';

const { Title } = Typography;


const TodoList = () => {

  const { todos, setTodos } = useContext(TodosContext);

  const [titleInput, setTitleInput] = useState("");

  const [displaedTodosType, setdisplaedTodosType] = useState("all");

  // FILTERATION ARRAYES

  const completedTodos = useMemo(() => {
    return todos.filter((t) => {
      return t.isCompleted;
    })
  }, [todos])

  const notCompletedTodos = useMemo(() => {
    return todos.filter((t) => {
      return !t.isCompleted;
    })
  }, [todos])

  let todosToBeRendered = todos
  if (displaedTodosType == "completed") {
    todosToBeRendered = completedTodos;
  } else if (displaedTodosType == "non-completed") {
    todosToBeRendered = notCompletedTodos;
  } else {
    todosToBeRendered = todos
  }
  const todosArr = todosToBeRendered.map((t) => {
    return <Todo key={t.id} todo={t} />
  })



  function handleAddClick() {
    const newTodo = {
      id: uuidv4(),
      title: titleInput,
      details: '',
      isCompleted: false
    }
    const updatedTodos = [...todos, newTodo]
    setTodos(updatedTodos)
    localStorage.setItem('todos', JSON.stringify(updatedTodos))
    setTitleInput("")
  }
  useEffect(() => {
    const storageTodos = JSON.parse(localStorage.getItem('todos'))
    setTodos(storageTodos)
  }, [])

  function changeDisplaedType(e) {
    setdisplaedTodosType(e.target.value)
  }
  return (
    
    <div className='flex'>
      <Card style={{ minWidth: "440px", backgroundColor: "#ddd6fe", maxHeight: "80vh", overflow: "scroll" }}>
        <Title level={2} style={{ fontWeight: "800" }}>مهامي</Title>
        <Divider style={{ borderColor: '#7e7979ff' }} />

        {/* FILTER BUTTONS */}
        <Radio.Group value={displaedTodosType} onChange={changeDisplaedType}>
          <Radio.Button value="all">الكل</Radio.Button>
          <Radio.Button value="completed" >المنجز</Radio.Button>
          <Radio.Button value="non-completed">غير المنجز</Radio.Button>
        </Radio.Group>
        {/*==== FILTER BUTTONS ====*/}

        {/* ALL TODOS */}
        <>{todosArr}</>

        {/*==== ALL TODOS ====*/}

        {/* INPUT + BUTTON */}
        <Row style={{ marginTop: "24px" }}>
          <Col span={18}><Input placeholder="عنوان المهمة" value={titleInput} onChange={(e) => {
            setTitleInput(e.target.value);
          }} /></Col>
          <Col span={6}>
            <Button className='btn-add' color="default" variant="solid" style={{ width: "90%", backgroundColor: "#4C1D95" }} onClick={() => {
              handleAddClick()
            }} disabled={titleInput.length == 0}>
              إضافة
            </Button></Col>
        </Row>
        {/*==== INPUT + BUTTON ====*/}
      </Card>
    </div>
  )
}

export default TodoList

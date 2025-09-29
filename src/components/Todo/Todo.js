import React from 'react'
import TodoS from './Todo.css'
import { Button } from 'antd';
import { CheckOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import { Card, Modal, Input } from 'antd';
import { Col, Row } from 'antd';
import { useContext, useState } from 'react';
import { TodosContext } from '../../Coontexts/TodosContext';


const Todo = ({ todo, handleCheck }) => {
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [updatedTodo, setupdatedTodo] = useState({ title: todo.title, details: todo.details })
    const { todos, setTodos } = useContext(TodosContext);

    // EVENT HANDLERS
    function handleCheckClick() {
        const updatedTodos = todos.map((t) => {
            if (t.id == todo.id) {
                t.isCompleted = !t.isCompleted;
            }
            return t;
        })
        setTodos(updatedTodos);
        localStorage.setItem('todos', JSON.stringify(updatedTodos))
    }

    function handleDeleteClick() {
        setShowDeleteModal(true)
    }
    function handleDeleteCancel() {
        setShowDeleteModal(false)
    }
    function handleDeleteConfirm() {
        const updatedTodos = todos.filter((t) => {
            return t.id != todo.id;
        })
        setTodos(updatedTodos)
        localStorage.setItem('todos', JSON.stringify(updatedTodos))
    }
    function handleUpdateClick() {
        setShowUpdateModal(true)
    }
    function handleUpdateCancel() {
        setShowUpdateModal(false)
    }
    function handleUpdateConfirm() {
        const updatedTodos = todos.map((t) => {
            if (t.id == todo.id) {
                return { ...t, title: updatedTodo.title, details: updatedTodo.details }
            } else {
                return t;
            }
        })
        setTodos(updatedTodos);
        setShowUpdateModal(false)
    }
    // === EVENT HANDLERS ==== //
    return (
        <>
            {/* DELETE MODAL */}
            <>
                <Modal
                    style={{ direction: "rtl" }}
                    title="هل أنت متأكد من رغبتك في حذف المهمة "
                    open={showDeleteModal}
                    onCancel={handleDeleteCancel}
                    cancelText="إغلاق"
                    okText="نعم , قم بالحذف"
                    onOk={handleDeleteConfirm}
                >
                    <p>لا يمكنك التراجع عن الحذف  </p>
                </Modal>
            </>
            {/*=== DELETE MODAL ===*/}

            {/* UPDATE MODAL */}
            <>
                <Modal
                    style={{ direction: "rtl" }}
                    title="تعديل المهمة ...."
                    open={showUpdateModal}
                    onCancel={handleUpdateCancel}
                    cancelText="إغلاق"
                    okText="تأكيد"
                    onOk={handleUpdateConfirm}
                >
                    <Input placeholder="عنوان المهمة" variant="underlined" value={updatedTodo.title} onChange={(e) => {
                        setupdatedTodo({ ...updatedTodo, title: e.target.value })
                    }} />
                    <Input placeholder="التفاصيل" variant="underlined" value={updatedTodo.details} onChange={(e) => {
                        setupdatedTodo({ ...updatedTodo, details: e.target.value })
                    }} />
                </Modal>
            </>
            {/* === UPDATE MODAL === */}
            <Card className='todoCard' style={{ minWidth: "440px", backgroundColor: "#EDE9FE", color: "#4C1D95", marginTop: "24px" }}>
                <Row>
                    <Col span={14} style={{ textAlign: "right" }}>
                        <h2 style={{ textDecoration: todo.isCompleted ? "line-through" : "none" }}>{todo.title}</h2>
                        <h5>{todo.details}</h5>
                    </Col>
                    <Col span={10} style={{ display: "flex", justifyContent: "space-around", alignItems: "center" }}>
                        {/* CHECK ICON BUTTON */}
                        <Button icon={<CheckOutlined style={{ color: todo.isCompleted ? "white" : "#8bc34a" }} />} style={{ backgroundColor: todo.isCompleted ? "#8bc34a" : "white", borderRadius: "32px", padding: "24px 24px" }} className='iconButton' onClick={() => {
                            handleCheckClick()
                        }} />
                        {/*=== CHECK ICON BUTTON ===*/}

                        {/* UPDATE ICON BUTTON */}
                        <Button icon={<EditOutlined style={{ color: "#1769aa" }} />} style={{ backgroundColor: "white", borderRadius: "32px", padding: "24px 24px" }} className='iconButton' onClick={() => {
                            handleUpdateClick()
                        }} />
                        {/*=== UPDATE ICON BUTTON ===*/}

                        {/* DELETE ICON BUTTON */}
                        <Button icon={<DeleteOutlined style={{ color: "#b23c16" }} />} style={{ backgroundColor: "white", borderRadius: "32px", padding: "24px 24px" }} className='iconButton' onClick={() => {
                            handleDeleteClick()
                        }} />
                        {/*=== DELETE ICON BUTTON ===*/}
                    </Col>
                </Row>
            </Card>
        </>

    )
}

export default Todo

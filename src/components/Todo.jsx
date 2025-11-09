import React from 'react'

const Todo = ({ prop, removeTodo, completeTodo }) => {
  return (
    <div className="todo" style={{textDecoration: prop.isCompleted ? "line-through" : ""}}>
              <div className="content">
                <p>{prop.text}</p>
                <p className="category">
                  ({prop.category})
                </p>
              </div>
              <div>
                <button className='complete' onClick={() => completeTodo(prop.id)}>Completar</button>
                <button className='remove' onClick={() => removeTodo(prop.id)}>X</button>
              </div>
    </div>
  )
}

export default Todo
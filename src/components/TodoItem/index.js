const TodoItem = ({todo, onDelete}) => {
  const {id, title} = todo

  return (
    <li className="todo-item">
      <p className="todo-title">{title}</p>
      <button type="button" className="delete-btn" onClick={() => onDelete(id)}>
        Delete
      </button>
    </li>
  )
}

export default TodoItem

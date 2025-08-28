const ToDo = require("./todoLib");

// GET /todos
const getAllTodos = (req, res) => {
  const todos = ToDo.getAll();
  res.json(todos);
};

// POST /todos
const createTodo = (req, res) => {
  const { task, completed, dueDate } = req.body;

  const newTodo = ToDo.addOne(task, completed, dueDate);

  if (newTodo) {
    res.json(newTodo);
  } else {
    res.status(400).json({ message: "Invalid data. Task, completed, and dueDate are required." });
  }
};

// GET /todos/:todoId
const getTodoById = (req, res) => {
  const todoId = req.params.todoId;
  const todo = ToDo.findById(todoId);

  if (todo) {
    res.json(todo);
  } else {
    res.status(404).json({ message: "Todo not found" });
  }
};

// PUT /todos/:todoId
const updateTodo = (req, res) => {
  const todoId = req.params.todoId;
  const { task, completed, dueDate } = req.body;

  const updatedTodo = ToDo.updateOneById(todoId, { task, completed, dueDate });

  if (updatedTodo) {
    res.json(updatedTodo);
  } else {
    res.status(404).json({ message: "Todo not found" });
  }
};

// DELETE /todos/:todoId
const deleteTodo = (req, res) => {
  const todoId = req.params.todoId;

  const isDeleted = ToDo.deleteOneById(todoId);

  if (isDeleted) {
    res.json({ message: "Todo deleted successfully" });
  } else {
    res.status(404).json({ message: "Todo not found" });
  }
};

module.exports = {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
};

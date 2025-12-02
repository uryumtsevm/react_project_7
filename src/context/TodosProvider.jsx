import { useState, useEffect } from "react";
import { getTodos, addTodo, updateTodo, deleteTodo } from "../api/api";
import { TodosContext } from "./TodosContext";

export const TodosProvider = ({ children }) => {
	const [todos, setTodos] = useState([]);
	const [refreshTodos, setRefreshTodos] = useState(false);

	const [isCreating, setIsCreating] = useState(false);
	const [isUpdating, setIsUpdating] = useState(false);
	const [isDeleting, setIsDeleting] = useState(false);

	const [search, setSearch] = useState("");
	const [isSorted, setIsSorted] = useState(false);

	useEffect(() => {
		getTodos().then((data) => setTodos(data));
	}, [refreshTodos]);

	const requestAddTodo = () => {
		setIsCreating(true);
		addTodo()
			.then(() => setRefreshTodos(!refreshTodos))
			.finally(() => setIsCreating(false));
	};

	const requestUpdateTodo = (id, oldTitle) => {
		const newTitle = prompt("Введите новый текст задачи:", oldTitle);
		if (!newTitle) return;

		setIsUpdating(true);
		updateTodo(id, { title: newTitle })
			.then(() => setRefreshTodos(!refreshTodos))
			.finally(() => setIsUpdating(false));
	};

	const requestDeleteTodo = (id) => {
		setIsDeleting(true);
		deleteTodo(id)
			.then(() => setRefreshTodos(!refreshTodos))
			.finally(() => setIsDeleting(false));
	};

	const toggleCompleted = (id, completed) => {
		updateTodo(id, { completed: !completed }).then(() =>
			setRefreshTodos(!refreshTodos),
		);
	};

	const contextValue = {
		todos,
		isCreating,
		isUpdating,
		isDeleting,
		search,
		isSorted,
		setSearch,
		setIsSorted,
		requestAddTodo,
		requestUpdateTodo,
		requestDeleteTodo,
		toggleCompleted,
	};

	return (
		<TodosContext.Provider value={contextValue}>
			{children}
		</TodosContext.Provider>
	);
};

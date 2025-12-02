import styles from "./App.module.css";

import { Controls } from "./components/Controls/Controls";
import { TodoItem } from "./components/TodoItem/TodoItem";

import { TodosProvider } from "./context/TodosProvider";
import { useTodos } from "./context/TodosContext";

const AppContent = () => {
	const {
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
	} = useTodos();

	let visibleTodos = todos.filter((todo) =>
		todo.title.toLowerCase().includes(search.toLowerCase()),
	);

	if (isSorted) {
		visibleTodos = [...visibleTodos].sort((a, b) =>
			a.title.localeCompare(b.title, "ru"),
		);
	}

	return (
		<div className={styles.app}>
			<h1 className={styles.title}>Список дел</h1>

			<Controls
				setSearch={setSearch}
				isSorted={isSorted}
				setIsSorted={setIsSorted}
				onAddTodo={requestAddTodo}
				isCreating={isCreating}
			/>

			<div className={styles.todoList}>
				{visibleTodos.map((todo) => (
					<TodoItem
						key={todo.id}
						{...todo}
						onToggle={toggleCompleted}
						onUpdate={requestUpdateTodo}
						onDelete={requestDeleteTodo}
						isUpdating={isUpdating}
						isDeleting={isDeleting}
					/>
				))}
			</div>
		</div>
	);
};

export const App = () => {
	return (
		<TodosProvider>
			<AppContent />
		</TodosProvider>
	);
};

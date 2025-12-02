import styles from "./TodoItem.module.css";
import { Button } from "../Button/Button";
import { useTodos } from "../../context/TodosContext";

export const TodoItem = ({ id, title, completed }) => {
	const {
		toggleCompleted,
		requestUpdateTodo,
		requestDeleteTodo,
		isUpdating,
		isDeleting,
	} = useTodos();

	const onToggle = toggleCompleted;
	const onUpdate = requestUpdateTodo;
	const onDelete = requestDeleteTodo;

	return (
		<div className={styles.todo}>
			<input
				type="checkbox"
				className={styles.checkbox}
				checked={completed}
				onChange={() => onToggle(id, completed)}
			/>

			<span
				className={`${styles.text} ${completed ? styles.completed : ""}`}
			>
				{title}
			</span>

			<div className={styles.actions}>
				<Button
					disabled={isUpdating}
					onClick={() => onUpdate(id, title)}
				>
					Обновить
				</Button>
				<Button disabled={isDeleting} onClick={() => onDelete(id)}>
					Удалить
				</Button>
			</div>
		</div>
	);
};

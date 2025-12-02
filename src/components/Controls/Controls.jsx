import { useRef } from "react";
import styles from "./Controls.module.css";
import { Button } from "../Button/Button";

import { useTodos } from "../../context/TodosContext";

export const Controls = () => {
	const { setSearch, isSorted, setIsSorted, requestAddTodo, isCreating } =
		useTodos();

	const onAddTodo = requestAddTodo;

	const debounce = (fn, delay) => {
		let timeoutId;
		return (...args) => {
			clearTimeout(timeoutId);
			timeoutId = setTimeout(() => fn(...args), delay);
		};
	};

	const debouncedSearch = useRef(
		debounce((value) => setSearch(value), 600),
	).current;

	return (
		<div className={styles.controls}>
			<input
				className={styles.search}
				type="text"
				placeholder="Поиск..."
				onChange={(e) => debouncedSearch(e.target.value)}
			/>

			<Button onClick={() => setIsSorted(!isSorted)}>
				{isSorted ? "Отключить сортировку" : "Сортировать A-Z"}
			</Button>

			<Button disabled={isCreating} onClick={onAddTodo}>
				Добавить задачу
			</Button>
		</div>
	);
};

const BASE_URL = "http://localhost:3005/todos";

export const getTodos = () => {
	return fetch(BASE_URL).then((response) => response.json());
};

export const addTodo = () => {
	return fetch(BASE_URL, {
		method: "POST",
		headers: { "Content-Type": "application/json;charset=utf-8" },
		body: JSON.stringify({
			title: "Новая задача",
			completed: false,
		}),
	}).then((response) => response.json());
};

export const updateTodo = (id, data) => {
	return fetch(`${BASE_URL}/${id}`, {
		method: "PATCH",
		headers: { "Content-Type": "application/json;charset=utf-8" },
		body: JSON.stringify(data),
	}).then((response) => response.json());
};

export const deleteTodo = (id) => {
	return fetch(`${BASE_URL}/${id}`, {
		method: "DELETE",
	}).then((response) => response.json());
};

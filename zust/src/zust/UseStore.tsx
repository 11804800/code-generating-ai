import { create } from "zustand";

type todo = {
    text: string,
    description: string,
    id: number
}

interface TodoList {
    todoLists: todo[];
    addNewTask: (item: todo) => void;
    updateTask: (index: number, item: todo) => void;
    deleteTask: (index: number) => void;
}

const useTodoStore = create<TodoList>()((set) => ({
    todoLists: [],
    addNewTask: (item: todo) => set((state) => ({
        todoLists: [...state.todoLists, item]
    })),
    updateTask: (index: number, item: todo) => set((state) => {
        const newList = [...state.todoLists];
        newList[index] = item;
        return { todoLists: newList };
    }),
    deleteTask: (index: number) => set((state) => {
        const newList = [...state.todoLists];
        newList.splice(index, 1);
        return { todoLists: newList };
    })
}))

export default useTodoStore;
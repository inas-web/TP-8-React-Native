import { create } from "zustand";
import * as SQLite from "expo-sqlite";
import { fetchTodosFromFirestore, addTodoToFirestore } from "../services/firestore";

const db = SQLite.openDatabaseSync("todos.db");

db.execSync(`
  CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL
  );
`);

export const useTodoStore = create((set, get) => ({
    todos: [],
    
    loadTodos: async (uid) => {
        // Charger depuis Firestore
        const remoteTodos = await fetchTodosFromFirestore(uid);
        
        // Synchroniser avec SQLite
        db.execSync("DELETE FROM todos");
        remoteTodos.forEach(t => {
            db.execSync("INSERT INTO todos (title) VALUES (?)", [t.title]);
        });
        
        // Charger depuis SQLite vers Zustand
        const localTodos = db.getAllSync("SELECT * FROM todos");
        set({ todos: localTodos });
    },
    
    addTodo: async (uid, title) => {
        // Ajouter à SQLite
        db.execSync("INSERT INTO todos (title) VALUES (?)", [title]);
        
        // Ajouter à Firestore
        await addTodoToFirestore(uid, { title });
        
        // Recharger
        get().loadTodos(uid);
    },
}));
import * as SQLite from 'expo-sqlite';

let dbPromise = null;

export function initDb() {
  if (!dbPromise) {
    dbPromise = (async () => {
      const db = await SQLite.openDatabaseAsync('tasks.db');

      await db.execAsync(`
        CREATE TABLE IF NOT EXISTS tasks (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          completed INTEGER NOT NULL DEFAULT 0,
          created_at TEXT DEFAULT CURRENT_TIMESTAMP
        );
      `);

      return db;
    })().catch((error) => {
      dbPromise = null;
      throw error;
    });
  }

  return dbPromise;
}

export async function loadTasks(keyword = '') {
  const db = await initDb();

  return db.getAllAsync(
    `SELECT * FROM tasks
     WHERE title LIKE ?
     ORDER BY id DESC`,
    [`%${keyword.trim()}%`]
  );
}

export async function insertTask(title) {
  const db = await initDb();

  await db.runAsync(
    'INSERT INTO tasks (title, completed) VALUES (?, ?)',
    [title.trim(), 0]
  );
}

export async function updateTask(id, title) {
  const db = await initDb();

  await db.runAsync(
    'UPDATE tasks SET title = ? WHERE id = ?',
    [title.trim(), id]
  );
}

export async function deleteTask(id) {
  const db = await initDb();

  await db.runAsync(
    'DELETE FROM tasks WHERE id = ?',
    [id]
  );
}

export async function toggleTask(id, completed) {
  const db = await initDb();

  await db.runAsync(
    'UPDATE tasks SET completed = ? WHERE id = ?',
    [completed ? 1 : 0, id]
  );
}
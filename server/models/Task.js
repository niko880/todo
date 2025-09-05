import { pool } from '../helper/db.js'

const selectAllTasks = async () => {
    return await pool.query('SELECT * FROM tasks')
}

const insertTask = async (description) => {
    return await pool.query('insert into tasks (description) values ($1) returning *', [description])
}

const deleteFromTasks = async (id) => {
    return await pool.query('delete from tasks WHERE id = $1', [id])
}


export { selectAllTasks, insertTask, deleteFromTasks }
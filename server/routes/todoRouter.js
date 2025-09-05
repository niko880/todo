import { pool } from '../helper/db.js'
import { auth } from '../helper/auth.js'
import { Router } from 'express'
import { getTasks, postTask, deleteTask } from '../controllers/TaskController.js'

const router = Router()

router.get("/", getTasks)

router.post("/create", postTask)

router.delete("/delete/:id", deleteTask)

/*
router.get('/', (req, res, next) => {
    pool.query('SELECT * FROM tasks',(err,result) => {
        if(err){
            return next(err)
        }
        res.status(200).json(result.rows || [])
    })
})

router.post('/create', auth,(req,res,next) => {
    const { task } = req.body

    if (!task) {
        return res.status(400).json({error: 'Task is required'})
    }

    pool.query('insert into tasks (description) values ($1) returning *', [task.description],
        (err,result) => {
            if (err) {
                return next(err)
            }
            return res.status(201).json({id: result.rows[0].id, description: task.description})
        }
    )
})

router.delete('/delete/:id', auth,(req,res,next) => {
    const { id } = req.params

    console.log(`Deleting task with id: ${id}`)
    pool.query('delete from tasks WHERE id = $1',
        [id], (err,result) => {
            if (err) {
                console.error(err.message)
                return next(err)
            }
            if (result.rowCount === 0) {
                const error = new Error('Task not found')
                error.status = 404
                return next(error)
            }
            return res.status(200).json({id:id})
        }
    )
})
*/

export default router
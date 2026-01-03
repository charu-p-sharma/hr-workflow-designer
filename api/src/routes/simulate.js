import express from 'express'
import { simulateWorkflow } from '../controllers/simulateController.js'

const router = express.Router()

router.post('/', simulateWorkflow)

export default router


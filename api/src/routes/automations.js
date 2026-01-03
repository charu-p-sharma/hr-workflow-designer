import express from 'express'
import { getAutomations } from '../controllers/automationsController.js'

const router = express.Router()

router.get('/', getAutomations)

export default router


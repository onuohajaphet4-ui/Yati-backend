import express from 'express'
import { createBooking, getBooking, deleteBooking } from '../controller/user.js'
const router = express.Router ()

router.post ('/create', createBooking)
router.get ('/all', getBooking)
router.delete ('/all/:id', deleteBooking)

export default router

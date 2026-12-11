import { Router } from "express"
import controller from '../controllers/registrosController.js'

const router = Router()

router.get('/registros', controller.listar)
router.get('/:codReg', controller.listarPorID)
router.post('/', controller.cadastrar)
router.put('/:codReg', controller.alterar)
router.delete('/:codReg', controller.deletar)

export default router
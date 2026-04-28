import { Router } from 'express'
import {coderun} from '../Controllers/codeController.js'

const app = Router();

app.get("/code", coderun);

export default app;
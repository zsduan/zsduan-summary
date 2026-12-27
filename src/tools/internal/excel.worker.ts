import { exposeTask } from './worker'
import { parseWorkbook } from './excel-reader'

exposeTask(parseWorkbook)

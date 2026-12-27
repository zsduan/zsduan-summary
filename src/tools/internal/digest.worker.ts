import { exposeTask } from './worker'
import { digestChunks } from './file-digest'

exposeTask(digestChunks)

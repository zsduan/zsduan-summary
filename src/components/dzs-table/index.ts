import Table from './dzs-table.vue'
import { withInstall } from '../../install'
export const DzsTable = withInstall(Table, 'DzsTable')
export default DzsTable
export type { statusInstance } from './types'
export type { DzsTableProps, DzsTableRow, DzsTableScope, DzsTableOperation, DzsTableSider, DzsTableDensity, DzsTableStatus, DzsTableChange, DzsTablePageChange, DzsTableExpose, DzsTableInstance, DzsTableNative, TableHeader, operationInstance, siderInstance, tableStatusInstance, dzsTableProps } from './types'

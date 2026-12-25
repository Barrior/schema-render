---
group:
  title: 案例集锦
  order: 951
toc: content
---

# 表格展开 children 数据验证

```tsx
import { useRef, useMemo } from 'react'
import { sleep } from '@examples/utils'
import schema from './helpers/schema'
import createDataSourceWithChildren from './helpers/createDataSourceWithChildren'
import SearchTable from '@schema-render/search-table-react'
import type { ISearchTableRef } from '@schema-render/search-table-react'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import type { IColumnType } from '@schema-render/search-table-react'

const Demo = () => {
  const STableRef = useRef<ISearchTableRef>(null)

  const columns = useMemo<IColumnType[]>(
    () => [
      {
        title: '单据编号',
        dataIndex: 'bill_no',
        width: 130,
      },
      {
        title: '单据日期',
        dataIndex: 'bill_date',
        width: 120,
      },
      {
        title: '单据状态',
        dataIndex: 'bill_status',
      },
      {
        title: '商品名称',
        dataIndex: 'goods_name',
        width: 130,
      },
      {
        title: '商品编码',
        dataIndex: 'goods_code',
        width: 130,
      },
      {
        title: '商品分类',
        dataIndex: 'goods_category',
      },
      {
        title: '供应商名称',
        dataIndex: 'supplier_name',
        width: 120,
      },
    ],
    []
  )

  return (
    <ConfigProvider locale={zhCN}>
      <SearchTable
        ref={STableRef}
        search={{ schema }}
        table={{
          columns,
          showRowNumber: false,
        }}
        request={async () => {
          await sleep()
          const data = createDataSourceWithChildren(3)
          return { data, total: 100 }
        }}
      />
    </ConfigProvider>
  )
}

export default Demo
```

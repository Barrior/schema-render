---
group:
  title: 案例集锦
  order: 950
toc: content
---

# 表格展开验证

```tsx
import { useRef, useMemo } from 'react'
import { sleep } from '@examples/utils'
import schema from './helpers/schema'
import createDataSource from './helpers/createDataSource'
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

  const expandable = {
    expandedRowRender: (record: any) => <p>我是展开行：{record.bill_no}</p>,
  }

  return (
    <ConfigProvider locale={zhCN}>
      <SearchTable
        ref={STableRef}
        search={{ schema }}
        table={{
          columns,
          showRowNumber: true,
          expandable,
        }}
        request={async () => {
          await sleep()
          const data = createDataSource(3)
          return { data, total: 100 }
        }}
      />
    </ConfigProvider>
  )
}

export default Demo
```

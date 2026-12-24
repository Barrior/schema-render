import type { IMaybePromise } from '@schema-render/core-react'
import { useMemoizedFn, utils } from '@schema-render/core-react'
import type { ButtonProps } from 'antd'
import { Button } from 'antd'
import type { ComponentRef, MouseEvent, ReactNode } from 'react'
import { forwardRef, useState } from 'react'

const { logger } = utils

type IButtonEvent = MouseEvent<HTMLElement, MouseEvent>

// 拿到 antd Button 的 ref 类型
type IButtonRef = ComponentRef<typeof Button>

interface IButtonLoadingProps extends Omit<ButtonProps, 'onClick'> {
  /**
   * 按钮内容
   */
  children: ReactNode
  /**
   * 点击事件处理
   */
  onClick?: (e: IButtonEvent) => IMaybePromise<void | unknown>
  /**
   * 事件 loading 效果
   */
  eventLoading?: boolean
}

/**
 * 内置加载 loading 的按钮
 * click 事件返回 promise 即可
 */
const ButtonLoading = forwardRef<IButtonRef, IButtonLoadingProps>(
  ({ children, onClick, eventLoading = true, ...restProps }, ref) => {
    const [loading, setLoading] = useState(false)

    const handleClick = useMemoizedFn(async (e: IButtonEvent) => {
      if (!eventLoading) {
        onClick?.(e)
        return
      }

      setLoading(true)
      try {
        await onClick?.(e)
      } catch (err) {
        logger.warn(err)
      }
      setLoading(false)
    })

    return (
      <Button ref={ref} loading={loading} {...restProps} onClick={handleClick as never}>
        {children}
      </Button>
    )
  }
)

ButtonLoading.displayName = 'ButtonLoading'

export default ButtonLoading

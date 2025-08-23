declare module 'react-window' {
  import type { CSSProperties } from 'react'
  export interface ListOnScrollProps {
    scrollDirection: 'forward' | 'backward'
    scrollOffset: number
    scrollUpdateWasRequested: boolean
  }

  export interface VariableSizeListProps {
    height: number
    itemCount: number
    itemSize: (index: number) => number
    onScroll?: (props: ListOnScrollProps) => void
    width: number
    outerRef?: any
    children: (args: { index: number; style: CSSProperties }) => JSX.Element
  }

  export class VariableSizeList<TItem = any> extends React.Component<VariableSizeListProps> {
    scrollToItem(index: number, align?: 'auto' | 'smart' | 'center' | 'end' | 'start'): void
    resetAfterIndex(index: number): void
  }
}



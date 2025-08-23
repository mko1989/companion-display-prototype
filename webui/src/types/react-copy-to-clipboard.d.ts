declare module 'react-copy-to-clipboard' {
  import type { ReactNode } from 'react'
  export interface CopyToClipboardProps {
    text: string
    onCopy?: (text: string, result: boolean) => void
    options?: any
    children?: ReactNode
  }

  export const CopyToClipboard: (props: CopyToClipboardProps) => JSX.Element
  export default CopyToClipboard
}



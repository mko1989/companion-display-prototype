import React, { useMemo } from 'react'
import { VariablesStore } from '~/Stores/VariablesStore'
import type { ObservableMap } from 'mobx'
import type { CompanionVariableValue } from '@companion-module/base'

interface TextValueWidgetProps {
  store: VariablesStore
  connectionLabel: string
  variableName: string
  // Optional: if provided, use this subset instead of fetching all connection values
  subsetValues?: ObservableMap<string, CompanionVariableValue | undefined>
  title?: string
  textColor?: string
  fontSize?: number
  textAlign?: 'left' | 'center' | 'right'
}

export function TextValueWidget({ store, connectionLabel, variableName, subsetValues, title, textColor, fontSize, textAlign }: TextValueWidgetProps): React.JSX.Element {
  const { label, name } = useMemo(() => {
    const defs = store.variableDefinitionsForLabel(connectionLabel)
    const found = defs.find((d) => d.name === variableName)
    return { label: connectionLabel, name: found?.name || variableName }
  }, [store, connectionLabel, variableName])

  const currentValue = subsetValues?.get(`${label}:${name}`)

  return (
    <div style={{ color: textColor || 'inherit', textAlign: textAlign || 'left' }}>
      {title ? (
        <div className="text-muted" style={{ fontSize: 12, marginBottom: 2 }}>
          {title}
        </div>
      ) : null}
      <div className="text-monospace" style={{ fontSize: fontSize ? Math.max(10, fontSize) : 14 }}>
        {label}:{name} = {currentValue === undefined ? '—' : String(currentValue)}
      </div>
    </div>
  )
}



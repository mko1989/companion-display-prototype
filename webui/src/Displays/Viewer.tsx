import React, { useMemo } from 'react'
import { trpc } from '~/Resources/TRPC'
import { useQuery } from '@tanstack/react-query'
import { VariablesStore } from '~/Stores/VariablesStore.js'
import { useVariablesSubscription } from '~/Hooks/useVariablesSubscription'
import { useVariablesSubset } from '~/Variables/useVariablesSubset'
import { TextValueWidget } from '~/Displays/TextValueWidget.js'

export function DisplayViewer({ id }: { id: string }): React.JSX.Element {
  const displayQuery = useQuery(trpc.displays.get.queryOptions({ id }))
  const display = displayQuery.data as any
  const isLoading = displayQuery.isLoading
  const [variablesStore] = React.useState(() => new VariablesStore())
  const variablesReady = useVariablesSubscription(variablesStore)

  // Compute a focused list of variables used by the display
  const subsetItems = useMemo(() => {
    const items: { label: string; name: string }[] = []
    for (const w of (display?.widgets as any[]) || []) {
      if (w.type === 'textValue') {
        const label = String((w.config as any)?.connectionLabel || '')
        const name = String((w.config as any)?.variableName || '')
        if (label && name) items.push({ label, name })
      }
    }
    // De-duplicate
    const seen = new Set<string>()
    const dedup: typeof items = []
    for (const it of items) {
      const key = `${it.label}:${it.name}`
      if (!seen.has(key)) {
        seen.add(key)
        dedup.push(it)
      }
    }
    return dedup
  }, [display?.widgets])

  // Focused values for used variables
  const subsetValues = useVariablesSubset(subsetItems)

  if (isLoading) return <div className="p-3">Loading display...</div>
  if (!display) return <div className="p-3">Display not found. ID: {id}</div>
  if (displayQuery.isError) {
    return <div className="p-3">Error loading display: {displayQuery.error?.message}</div>
  }

  // Fullscreen viewer with black background and absolute-positioned widgets
  const bgColor = (display as any).backgroundColor || '#000'
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: bgColor,
        color: '#fff',
        overflow: 'hidden',
        margin: 0,
        padding: 0,
      }}
    >
      {!variablesReady ? (
        <div style={{ padding: 16, color: '#bbb' }}>Loading variables…</div>
      ) : !((display as any).widgets || []).length ? (
        <div style={{ padding: 16, color: '#bbb' }}>This display is empty.</div>
      ) : (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          {((display as any).widgets || []).map((w: any) => (
            <div
              key={w.id}
              style={{
                position: 'absolute',
                left: `${Math.max(0, Number(w.x) || 0) * (100 / 12)}%`,
                top: `${Math.max(0, Number(w.y) || 0) * 60}px`,
                width: `${Math.max(1, Math.min(12, Number(w.w) || 1)) * (100 / 12)}%`,
                height: `${Math.max(1, Number(w.h) || 1) * 60}px`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
              }}
            >
              {w.type === 'textValue' && (
                <TextValueWidget
                  store={variablesStore}
                  subsetValues={subsetValues}
                  connectionLabel={String((w.config as any)?.connectionLabel || '')}
                  variableName={String((w.config as any)?.variableName || '')}
                  title={String((w.config as any)?.title || '')}
                  textColor={String((w.config as any)?.textColor || '#ffffff')}
                  fontSize={Number((w.config as any)?.fontSize) || 18}
                  textAlign={(String((w.config as any)?.textAlign || 'left') as any)}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}





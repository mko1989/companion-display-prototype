import React, { useMemo, useRef, useState } from 'react'
import { trpc, useMutationExt } from '~/Resources/TRPC'
import { VariablesStore } from '~/Stores/VariablesStore.js'
import { useVariablesSubscription } from '~/Hooks/useVariablesSubscription'
import { useVariablesSubset } from '~/Variables/useVariablesSubset'
import { observer } from 'mobx-react-lite'
import { TextValueWidget } from '~/Displays/TextValueWidget.js'
import { nanoid } from 'nanoid'
import type { DisplayModel, DisplayWidgetModel } from '@companion-app/shared/Model/Display.js'
import { useQuery } from '@tanstack/react-query'

interface DesignerProps {
  id: string
}

export const DisplayDesigner = observer(function DisplayDesigner({ id }: DesignerProps): React.JSX.Element {
  const displayQuery = useQuery(trpc.displays.get.queryOptions({ id }))
  const updateMutation = useMutationExt(trpc.displays.update.mutationOptions())

  const display = displayQuery.data as DisplayModel | undefined
  const [name, setName] = useState<string>('')
  const [backgroundColor, setBackgroundColor] = useState<string>('#000000')

  // Minimal variable picker demo state
  const [selectedLabel, setSelectedLabel] = useState<string>('')
  const [selectedVar, setSelectedVar] = useState<string>('')
  const [newWidgetTitle, setNewWidgetTitle] = useState<string>('')

  const [widgets, setWidgets] = useState<DisplayWidgetModel[]>([])

  // Variables live data for widget binding and preview
  const [variablesStore] = useState(() => new VariablesStore())
  const variablesReady = useVariablesSubscription(variablesStore)

  // Compute subset of variables used by widgets for efficient fetching
  const subsetItems = useMemo(() => {
    const items: { label: string; name: string }[] = []
    for (const w of widgets) {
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
  }, [widgets])

  // Focused values for used variables in widgets
  const subsetValues = useVariablesSubset(subsetItems)
  const canvasRef = useRef<HTMLDivElement | null>(null)

  // Drag/resize state
  const dragState = useRef<
    | null
    | {
        type: 'move' | 'resize'
        id: string
        startClientX: number
        startClientY: number
        startX: number
        startY: number
        startW: number
        startH: number
      }
  >(null)

  const GRID_COLUMNS = 12
  const GRID_ROWS = 12

  const computeColWidth = (): number => {
    const el = canvasRef.current
    if (!el) return 1
    const rect = el.getBoundingClientRect()
    return rect.width / GRID_COLUMNS
  }

  const computeRowHeight = (): number => {
    const el = canvasRef.current
    if (!el) return 1
    const rect = el.getBoundingClientRect()
    return rect.height / GRID_ROWS
  }

  const onPointerMove = React.useCallback(
    (e: PointerEvent) => {
      const state = dragState.current
      if (!state) return
      e.preventDefault()
      const colWidth = computeColWidth()
      const rowHeight = computeRowHeight()
      const dx = (e.clientX - state.startClientX) / (colWidth || 1)
      const dy = (e.clientY - state.startClientY) / (rowHeight || 1)

      if (state.type === 'move') {
        setWidgets((prev) =>
          prev.map((w) =>
            w.id === state.id
              ? {
                  ...w,
                  x: Math.max(0, Math.min(GRID_COLUMNS - 1, Math.round(state.startX + dx))),
                  y: Math.max(0, Math.min(GRID_ROWS - 1, Math.round(state.startY + dy))),
                }
              : w
          )
        )
      } else if (state.type === 'resize') {
        setWidgets((prev) =>
          prev.map((w) =>
            w.id === state.id
              ? {
                  ...w,
                  w: Math.max(1, Math.min(GRID_COLUMNS, Math.round(state.startW + dx))),
                  h: Math.max(1, Math.min(GRID_ROWS, Math.round(state.startH + dy))),
                }
              : w
          )
        )
      }
    },
    []
  )

  const onPointerUp = React.useCallback(() => {
    const state = dragState.current
    if (!state || !display) return
    dragState.current = null
    // Persist updated widget
    updateMutation.mutate(
      { model: { ...display, name, backgroundColor, widgets } as DisplayModel },
      { onSuccess: () => displayQuery.refetch() }
    )
    window.removeEventListener('pointermove', onPointerMove)
    window.removeEventListener('pointerup', onPointerUp)
  }, [display, name, backgroundColor, widgets, updateMutation, displayQuery, onPointerMove])

  const beginDrag = (id: string, type: 'move' | 'resize', e: React.PointerEvent) => {
    const w = widgets.find((x) => x.id === id)
    if (!w) return
    dragState.current = {
      type,
      id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startX: Number(w.x) || 0,
      startY: Number(w.y) || 0,
      startW: Math.max(1, Number(w.w) || 1),
      startH: Math.max(1, Number(w.h) || 1),
    }
    window.addEventListener('pointermove', onPointerMove, { passive: false })
    window.addEventListener('pointerup', onPointerUp, { passive: true })
  }

  React.useEffect(() => {
    if (display) {
      setName(display.name)
      setBackgroundColor(display.backgroundColor || '#000000')
      setWidgets(display.widgets || [])
    }
  }, [display])

  const canSave = useMemo(() => !!display && name.trim().length > 0, [display, name])

  const addTextWidget = () => {
    if (!display || !selectedLabel || !selectedVar) return
    const newWidget: DisplayWidgetModel = {
      id: nanoid(),
      type: 'textValue',
      x: 0,
      y: 0,
      w: 4,
      h: 2,
      config: {
        connectionLabel: selectedLabel,
        variableName: selectedVar,
        title: newWidgetTitle,
      },
    }
    const newWidgets = [...widgets, newWidget]
    setWidgets(newWidgets)
    updateMutation.mutate(
      { model: { ...display, name, backgroundColor, widgets: newWidgets } as DisplayModel },
      { onSuccess: () => displayQuery.refetch() }
    )
  }

  const removeWidget = (id: string) => {
    if (!display) return
    const newWidgets = widgets.filter((w) => w.id !== id)
    setWidgets(newWidgets)
    updateMutation.mutate(
      { model: { ...display, name, backgroundColor, widgets: newWidgets } as DisplayModel },
      { onSuccess: () => displayQuery.refetch() }
    )
  }

  const updateWidgetDims = (id: string, patch: Partial<Pick<DisplayWidgetModel, 'x' | 'y' | 'w' | 'h'>>): void => {
    if (!display) return
    const newWidgets = widgets.map((w) => (w.id === id ? { ...w, ...patch } : w))
    setWidgets(newWidgets)
  }

  if (displayQuery.isLoading) {
    return <div className="p-3">Loading display...</div>
  }
  if (!display) {
    return <div className="p-3">Display not found. ID: {id}</div>
  }
  if (displayQuery.isError) {
    return <div className="p-3">Error loading display: {displayQuery.error?.message}</div>
  }

  return (
    <div className="p-3" style={{ overflowY: 'auto', height: '100%', maxHeight: '100%' }}>
      <div className="d-flex justify-content-between align-items-center mb-3" style={{ gap: 12 }}>
        <div className="d-flex align-items-center" style={{ gap: 12 }}>
          <h4 className="m-0">Designer</h4>
          <div className="text-muted" style={{ fontSize: 13 }}>16:9 canvas • Grid 12×12 • Drag to move, corner to resize</div>
        </div>
        <div className="d-flex gap-2">
          <button
            className="btn btn-sm btn-primary"
            disabled={!canSave}
            onClick={() =>
              updateMutation.mutate(
                { model: { ...display, name, backgroundColor, widgets } },
                { onSuccess: () => displayQuery.refetch() }
              )
            }
          >
            Save
          </button>
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">Name</label>
        <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <div className="mb-3">
        <label className="form-label">Viewer background</label>
        <input
          className="form-control form-control-color"
          type="color"
          value={backgroundColor}
          onChange={(e) => setBackgroundColor(e.target.value)}
        />
      </div>

      <div className="border rounded p-3 bg-light">
        <div className="mb-2">
          <small className="text-muted">
            Display ID: {display.id} | Widgets: {widgets.length} | Variables ready: {variablesReady ? 'Yes' : 'No'}
          </small>
        </div>
        {!widgets.length && (
          <div className="text-center py-4">
            <h6 className="text-muted mb-3">Welcome to your Display Designer!</h6>
            <p className="text-muted small mb-3">Your display is currently empty. Add some widgets to get started.</p>
          </div>
        )}

        <div className="mt-3 row g-2 align-items-end">
          <div className="col-12 col-md-6 col-xl-4">
            <label className="form-label">Connection</label>
            <select
              className="form-select form-select-sm"
              disabled={!variablesReady}
              value={selectedLabel}
              onChange={(e) => {
                setSelectedLabel(e.target.value)
                setSelectedVar('')
              }}
            >
              <option value="">Select…</option>
              {Array.from(variablesStore.variables.keys()).map((label) => (
                <option key={label} value={label}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div className="col-12 col-md-6 col-xl-4">
            <label className="form-label">Variable</label>
            <select
              className="form-select form-select-sm"
              disabled={!variablesReady || !selectedLabel}
              value={selectedVar}
              onChange={(e) => setSelectedVar(e.target.value)}
            >
              <option value="">Select…</option>
              {selectedLabel &&
                variablesStore.variableDefinitionsForLabel(selectedLabel).map((v) => (
                  <option key={v.name} value={v.name}>
                    {v.name}
                  </option>
                ))}
            </select>
          </div>
          <div className="col-12 col-xl-4">
            <div className="border rounded p-2 bg-white">
              {selectedLabel && selectedVar ? (
                <TextValueWidget
                  store={variablesStore}
                  subsetValues={subsetValues}
                  connectionLabel={selectedLabel}
                  variableName={selectedVar}
                  title={newWidgetTitle}
                />
              ) : (
                <span className="text-muted small">Select a variable to preview</span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-2">
          <div className="row g-2 mb-2">
            <div className="col-12 col-md-6 col-xl-4">
              <label className="form-label">Widget title</label>
              <input
                className="form-control form-control-sm"
                placeholder="Optional title"
                value={newWidgetTitle}
                onChange={(e) => setNewWidgetTitle(e.target.value)}
              />
            </div>
          </div>
          <button
            className="btn btn-sm btn-outline-primary"
            disabled={!selectedLabel || !selectedVar}
            onClick={addTextWidget}
          >
            Add Text widget
          </button>
        </div>

        <div className="mt-3">
          <label className="form-label d-flex justify-content-between align-items-center">
            <span>Canvas (16:9) — Widgets ({widgets.length})</span>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault()
                window.open(`/display/${display.id}`, '_blank', 'noopener,noreferrer')
              }}
              className="small"
            >
              Open full-screen viewer
            </a>
          </label>
          <div
            ref={canvasRef}
            style={{
              position: 'relative',
              width: '100%',
              aspectRatio: '16 / 9',
              background: '#111',
              borderRadius: 8,
              border: '1px solid #333',
              userSelect: dragState.current ? 'none' : undefined,
            }}
          >
            {widgets.map((w) => (
              <div
                key={w.id}
                className="p-2"
                style={{
                  position: 'absolute',
                  left: `${(Math.max(0, Number(w.x) || 0) * 100) / 12}%`,
                  top: `${(Math.max(0, Number(w.y) || 0) * 100) / 12}%`,
                  width: `${(Math.max(1, Math.min(12, Number(w.w) || 1)) * 100) / 12}%`,
                  height: `${(Math.max(1, Number(w.h) || 1) * 100) / 12}%`,
                  background: 'rgba(255,255,255,0.04)',
                  outline: '1px dashed rgba(255,255,255,0.2)',
                  cursor: 'move',
                }}
                onPointerDown={(e) => beginDrag(w.id, 'move', e)}
              >
                {w.type === 'textValue' && (
                  <TextValueWidget
                    store={variablesStore}
                    subsetValues={subsetValues}
                    connectionLabel={String((w.config as any)?.connectionLabel || '')}
                    variableName={String((w.config as any)?.variableName || '')}
                    title={String((w.config as any)?.title || '')}
                    textColor={String((w.config as any)?.textColor || '#fff')}
                    fontSize={Number((w.config as any)?.fontSize) || 18}
                    textAlign={(String((w.config as any)?.textAlign || 'left') as any)}
                  />
                )}
                <div
                  onPointerDown={(e) => {
                    e.stopPropagation()
                    beginDrag(w.id, 'resize', e)
                  }}
                  style={{
                    position: 'absolute',
                    right: 2,
                    bottom: 2,
                    width: 12,
                    height: 12,
                    cursor: 'nwse-resize',
                    background: 'transparent',
                    borderRight: '2px solid rgba(255,255,255,0.5)',
                    borderBottom: '2px solid rgba(255,255,255,0.5)',
                  }}
                  aria-label="Resize"
                />
              </div>
            ))}
          </div>
        </div>

        {!!widgets.length && (
          <div className="mt-3">
            <label className="form-label">Widget properties</label>
            {widgets.map((w) => (
              <div className="border rounded p-2 mb-2" key={`props-${w.id}`}>
                <div className="row g-2 align-items-end">
                  <div className="col-6 col-md-3">
                    <label className="form-label form-label-sm">Title</label>
                    <input
                      className="form-control form-control-sm"
                      value={String((w.config as any)?.title || '')}
                      onChange={(e) => {
                        const title = e.target.value
                        setWidgets((prev) => prev.map((x) => (x.id === w.id ? { ...x, config: { ...x.config, title } } : x)))
                      }}
                    />
                  </div>
                  <div className="col-6 col-md-3">
                    <label className="form-label form-label-sm">Text color</label>
                    <input
                      className="form-control form-control-sm"
                      type="color"
                      value={String((w.config as any)?.textColor || '#ffffff')}
                      onChange={(e) => {
                        const textColor = e.target.value
                        setWidgets((prev) => prev.map((x) => (x.id === w.id ? { ...x, config: { ...x.config, textColor } } : x)))
                      }}
                    />
                  </div>
                  <div className="col-6 col-md-3">
                    <label className="form-label form-label-sm">Font size</label>
                    <input
                      className="form-control form-control-sm"
                      type="number"
                      min={8}
                      max={200}
                      value={Number((w.config as any)?.fontSize) || 18}
                      onChange={(e) => {
                        const fontSize = Number(e.target.value)
                        setWidgets((prev) => prev.map((x) => (x.id === w.id ? { ...x, config: { ...x.config, fontSize } } : x)))
                      }}
                    />
                  </div>
                  <div className="col-6 col-md-3">
                    <label className="form-label form-label-sm">Align</label>
                    <select
                      className="form-select form-select-sm"
                      value={String((w.config as any)?.textAlign || 'left')}
                      onChange={(e) => {
                        const textAlign = e.target.value
                        setWidgets((prev) => prev.map((x) => (x.id === w.id ? { ...x, config: { ...x.config, textAlign } } : x)))
                      }}
                    >
                      <option value="left">Left</option>
                      <option value="center">Center</option>
                      <option value="right">Right</option>
                    </select>
                  </div>
                </div>

                <div className="row g-2 mt-2">
                  <div className="col-3 col-md-2">
                    <label className="form-label form-label-sm">X</label>
                    <input
                      className="form-control form-control-sm"
                      type="number"
                      min={0}
                      max={11}
                      value={Number(w.x) || 0}
                      onChange={(e) => updateWidgetDims(w.id, { x: Number(e.target.value) })}
                    />
                  </div>
                  <div className="col-3 col-md-2">
                    <label className="form-label form-label-sm">Y</label>
                    <input
                      className="form-control form-control-sm"
                      type="number"
                      min={0}
                      value={Number(w.y) || 0}
                      onChange={(e) => updateWidgetDims(w.id, { y: Number(e.target.value) })}
                    />
                  </div>
                  <div className="col-3 col-md-2">
                    <label className="form-label form-label-sm">W</label>
                    <input
                      className="form-control form-control-sm"
                      type="number"
                      min={1}
                      max={12}
                      value={Math.max(1, Math.min(12, Number(w.w) || 1))}
                      onChange={(e) => updateWidgetDims(w.id, { w: Number(e.target.value) })}
                    />
                  </div>
                  <div className="col-3 col-md-2">
                    <label className="form-label form-label-sm">H</label>
                    <input
                      className="form-control form-control-sm"
                      type="number"
                      min={1}
                      value={Math.max(1, Number(w.h) || 1)}
                      onChange={(e) => updateWidgetDims(w.id, { h: Number(e.target.value) })}
                    />
                  </div>
                  <div className="col-12 col-md-4 text-end">
                    <button className="btn btn-sm btn-outline-danger" onClick={() => removeWidget(w.id)}>
                      Remove widget
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
})



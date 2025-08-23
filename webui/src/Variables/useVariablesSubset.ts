import { useEffect, useMemo } from 'react'
import { observable, ObservableMap, runInAction } from 'mobx'
import type { CompanionVariableValue } from '@companion-module/base'
import { useQuery } from '@tanstack/react-query'
import { trpc } from '~/Resources/TRPC'

export interface VariableSubsetItem {
  label: string
  name: string
}

/**
 * Fetches a focused subset of variable values and returns them as an observable map keyed by "label:name".
 */
export function useVariablesSubset(
  items: VariableSubsetItem[]
): ObservableMap<string, CompanionVariableValue | undefined> {
  const valuesStore = useMemo(() => observable.map<string, CompanionVariableValue | undefined>([]), [])

  const enabled = items.length > 0

  const query = useQuery(
    trpc.variables.values.subset.queryOptions(
      {
        items,
      },
      {
        enabled,
        refetchInterval: enabled ? 500 : false,
        refetchOnMount: 'always',
        refetchOnReconnect: 'always',
      }
    ) as any
  )

  useEffect(() => {
    if (!enabled) {
      runInAction(() => valuesStore.clear())
      return
    }
    runInAction(() => {
      valuesStore.replace((query as any).data || {})
    })
  }, [enabled, valuesStore, (query as any).data, (query as any).isError])

  return valuesStore
}



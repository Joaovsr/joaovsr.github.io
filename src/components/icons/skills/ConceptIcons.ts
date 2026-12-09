import { defineComponent, h } from 'vue'

function makeStrokeIcon(name: string, color: string, paths: string[]) {
  return defineComponent({
    name,
    render() {
      return h(
        'svg',
        {
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: color,
          'stroke-width': '1.9',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          xmlns: 'http://www.w3.org/2000/svg'
        },
        paths.map(d => h('path', { d }))
      )
    }
  })
}

export const SparklesIcon = makeStrokeIcon('SparklesIcon', '#9EC5FE', [
  'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z',
  'M19 3v3M20.5 4.5h-3M5 17v3M6.5 18.5h-3'
])

export const RagIcon = makeStrokeIcon('RagIcon', '#6EA8FE', [
  'M4 5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5z',
  'M13 3v5h5',
  'M10.5 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  'M14.5 16.5l-2-2'
])

export const AgentIcon = makeStrokeIcon('AgentIcon', '#72B4FF', [
  'M12 4a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  'M5 16a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  'M19 16a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  'M10.5 8.5L6.5 16M13.5 8.5l4 7.5M7.5 18.5h9'
])

export const ToolIcon = makeStrokeIcon('ToolIcon', '#D9A05B', [
  'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z'
])

export const ShieldIcon = makeStrokeIcon('ShieldIcon', '#5CC98F', [
  'M12 3l7 3v5c0 5-3.2 8.7-7 10-3.8-1.3-7-5-7-10V6l7-3z',
  'M9.5 12l1.8 1.8L15 10'
])

export const EvalIcon = makeStrokeIcon('EvalIcon', '#D9A05B', [
  'M4 19h16',
  'M7 15l3-4 3 2 4-6',
  'M17 7h-3M17 7v3'
])

export const DatabaseIcon = makeStrokeIcon('DatabaseIcon', '#6EA8FE', [
  'M12 4c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3z',
  'M4 7v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7',
  'M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3'
])

export const ApiIcon = makeStrokeIcon('ApiIcon', '#9AA3B2', [
  'M8 7L3 12l5 5',
  'M16 7l5 5-5 5',
  'M13.5 5l-3 14'
])

export const SocketIcon = makeStrokeIcon('SocketIcon', '#5CC98F', [
  'M7 16l-4-4 4-4',
  'M3 12h11',
  'M17 8l4 4-4 4',
  'M21 12H10'
])

export const PipelineIcon = makeStrokeIcon('PipelineIcon', '#72B4FF', [
  'M4 6h6v4H4z',
  'M14 14h6v4h-6z',
  'M10 8h4a2 2 0 0 1 2 2v4',
  'M14 16h-4a2 2 0 0 1-2-2v-4'
])

export const ChartIcon = makeStrokeIcon('ChartIcon', '#9EC5FE', [
  'M4 19h16',
  'M7 16V10',
  'M12 16V6',
  'M17 16v-4'
])

export const BellIcon = makeStrokeIcon('BellIcon', '#D9A05B', [
  'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9',
  'M13.73 21a2 2 0 0 1-3.46 0'
])

export const MobileUiIcon = makeStrokeIcon('MobileUiIcon', '#6EA8FE', [
  'M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z',
  'M11 17h2'
])

export const LayersIcon = makeStrokeIcon('LayersIcon', '#9EC5FE', [
  'M12 3l9 4.5-9 4.5-9-4.5L12 3z',
  'M3 12l9 4.5 9-4.5',
  'M3 16.5L12 21l9-4.5'
])

export const DeployIcon = makeStrokeIcon('DeployIcon', '#5CC98F', [
  'M12 19V5',
  'M6 11l6-6 6 6',
  'M5 19h14'
])

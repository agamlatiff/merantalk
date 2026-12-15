import { useEffect, useRef } from 'react'
import type { Rive } from '@rive-app/canvas'
import type { MeraPose } from './Mera'

export function useMeraRig(pose: MeraPose, enabled = true, buffer?: ArrayBuffer) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const instance = useRef<Rive | null>(null)
  const current = useRef(pose)
  useEffect(() => {
    current.current = pose
    const rig = instance.current
    if (rig) selectPose(rig, pose)
  }, [pose])

  useEffect(() => {
    const target = canvas.current
    if (!enabled || !target || !('IntersectionObserver' in window)) return
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    let pending: Rive | null = null
    let visible = false
    let generation = 0

    function reset() {
      generation++
      pending?.cleanup()
      pending = null
      instance.current?.cleanup()
      instance.current = null
      target?.parentElement?.removeAttribute('data-rendered')
    }

    async function update() {
      reset()
      if (!motion.matches || !visible || !target) return
      const token = generation
      try {
        const { createRig } = await import('./meraRuntime')
        if (generation !== token) return
        const rig = createRig(
          target,
          () => {
            if (generation !== token) return
            pending = null
            instance.current = rig
            selectPose(rig, current.current)
            rig.resizeDrawingSurfaceToCanvas()
            target.parentElement?.setAttribute('data-rendered', 'true')
          },
          () => {
            if (generation === token) reset()
          },
          buffer,
        )
        pending = rig
      } catch {
        // Keep the SVG visible when the optional runtime chunk is unavailable.
        if (generation === token) reset()
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      void update()
    })
    observer.observe(target)
    motion.addEventListener('change', update)
    const resize = new ResizeObserver(() => instance.current?.resizeDrawingSurfaceToCanvas())
    resize.observe(target)
    return () => {
      observer.disconnect()
      resize.disconnect()
      motion.removeEventListener('change', update)
      reset()
    }
  }, [enabled, buffer])
  return canvas
}

function selectPose(rig: Rive, pose: MeraPose) {
  const input = rig.stateMachineInputs('Mera')?.find((item) => item.name === 'pose')
  const index = rig.animationNames.indexOf(pose)
  if (input && index >= 0) input.value = index
}

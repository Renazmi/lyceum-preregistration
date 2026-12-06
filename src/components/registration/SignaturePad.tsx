import { useCallback, useEffect, useRef, useState } from 'react'
import { Eraser } from 'lucide-react'

type Point = { x: number; y: number }
type Stroke = Point[]

type SignaturePadProps = {
  onChange: (dataUrl: string | null) => void
  /** Existing exported signature, restored when the pad is remounted by step navigation. */
  value?: string
  error?: string
}

const INK = '#172554'
const LINE_WIDTH = 2.4
/** Ignore stray taps: a stroke shorter than this (in CSS px) is not a signature. */
const MIN_STROKE_LENGTH = 4

function strokeLength(points: Stroke) {
  let total = 0
  for (let i = 1; i < points.length; i += 1) {
    total += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y)
  }
  return total
}

function drawStroke(ctx: CanvasRenderingContext2D, points: Stroke) {
  if (points.length === 0) return
  ctx.beginPath()
  ctx.moveTo(points[0].x, points[0].y)
  if (points.length === 1) {
    ctx.lineTo(points[0].x + 0.01, points[0].y)
  } else if (points.length === 2) {
    ctx.lineTo(points[1].x, points[1].y)
  } else {
    for (let i = 1; i < points.length - 1; i += 1) {
      const midX = (points[i].x + points[i + 1].x) / 2
      const midY = (points[i].y + points[i + 1].y) / 2
      ctx.quadraticCurveTo(points[i].x, points[i].y, midX, midY)
    }
    const last = points[points.length - 1]
    ctx.lineTo(last.x, last.y)
  }
  ctx.lineWidth = LINE_WIDTH
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.strokeStyle = INK
  ctx.stroke()
}

/**
 * Functional signature pad drawn with HTML5 Canvas.
 *
 * Strokes are kept as point lists in CSS pixels and replayed whenever the canvas
 * is resized or the device pixel ratio changes, so the drawing stays sharp and
 * the coordinates stay accurate at any screen size.
 */
export function SignaturePad({ onChange, value, error }: SignaturePadProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const strokesRef = useRef<Stroke[]>([])
  const activeStrokeRef = useRef<Stroke | null>(null)
  const restoredImageRef = useRef<HTMLImageElement | null>(null)
  const drawingRef = useRef(false)
  const onChangeRef = useRef(onChange)
  const [hasInk, setHasInk] = useState(false)

  onChangeRef.current = onChange

  const redraw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const dpr = window.devicePixelRatio || 1
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.scale(dpr, dpr)
    const restored = restoredImageRef.current
    if (restored) {
      const cssWidth = canvas.width / dpr
      const cssHeight = canvas.height / dpr
      const scale = Math.min(cssWidth / restored.width, cssHeight / restored.height)
      const width = restored.width * scale
      const height = restored.height * scale
      ctx.drawImage(restored, (cssWidth - width) / 2, (cssHeight - height) / 2, width, height)
    }
    strokesRef.current.forEach((stroke) => drawStroke(ctx, stroke))
    if (activeStrokeRef.current) drawStroke(ctx, activeStrokeRef.current)
  }, [])

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current
    const frame = frameRef.current
    if (!canvas || !frame) return
    const rect = frame.getBoundingClientRect()
    const width = Math.max(1, Math.round(rect.width))
    const height = Math.max(1, Math.round(rect.height))
    const dpr = window.devicePixelRatio || 1
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    redraw()
  }, [redraw])

  useEffect(() => {
    if (!value) {
      restoredImageRef.current = null
      if (strokesRef.current.length === 0) setHasInk(false)
      redraw()
      return
    }
    if (strokesRef.current.length > 0 || restoredImageRef.current) return
    const image = new Image()
    image.onload = () => {
      restoredImageRef.current = image
      setHasInk(true)
      redraw()
    }
    image.src = value
  }, [value, redraw])

  useEffect(() => {
    syncCanvasSize()
    const frame = frameRef.current
    if (!frame || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', syncCanvasSize)
      return () => window.removeEventListener('resize', syncCanvasSize)
    }
    const observer = new ResizeObserver(() => syncCanvasSize())
    observer.observe(frame)
    window.addEventListener('resize', syncCanvasSize)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', syncCanvasSize)
    }
  }, [syncCanvasSize])

  const pointFromEvent = (event: React.PointerEvent<HTMLCanvasElement>): Point => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }
    const rect = canvas.getBoundingClientRect()
    return { x: event.clientX - rect.left, y: event.clientY - rect.top }
  }

  const commitStroke = () => {
    const stroke = activeStrokeRef.current
    activeStrokeRef.current = null
    drawingRef.current = false
    if (!stroke) return
    const isInk = stroke.length > 1 && strokeLength(stroke) >= MIN_STROKE_LENGTH
    if (isInk) {
      strokesRef.current = [...strokesRef.current, stroke]
      setHasInk(true)
      redraw()
      const canvas = canvasRef.current
      onChangeRef.current(canvas ? canvas.toDataURL('image/png') : null)
    } else {
      redraw()
    }
  }

  const clear = () => {
    strokesRef.current = []
    activeStrokeRef.current = null
    drawingRef.current = false
    setHasInk(false)
    redraw()
    onChangeRef.current(null)
  }

  return (
    <div>
      <div
        ref={frameRef}
        className={`relative h-[200px] w-full overflow-hidden rounded-lg border bg-white shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] sm:h-[220px] ${
          error ? 'border-[#DC2626]' : 'border-[#CBD5E1]'
        }`}
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Signature pad. Draw your signature here with a mouse, finger, stylus, or touchpad."
          className="absolute inset-0 block h-full w-full cursor-crosshair touch-none select-none"
          onPointerDown={(event) => {
            if (event.pointerType === 'mouse' && event.button !== 0) return
            event.preventDefault()
            try {
              event.currentTarget.setPointerCapture(event.pointerId)
            } catch {
              /* Synthetic pointer events have no active pointer to capture. */
            }
            drawingRef.current = true
            activeStrokeRef.current = [pointFromEvent(event)]
          }}
          onPointerMove={(event) => {
            if (!drawingRef.current || !activeStrokeRef.current) return
            event.preventDefault()
            const point = pointFromEvent(event)
            const points = activeStrokeRef.current
            const last = points[points.length - 1]
            if (Math.hypot(point.x - last.x, point.y - last.y) < 0.7) return
            activeStrokeRef.current = [...points, point]
            redraw()
          }}
          onPointerUp={(event) => {
            try {
              if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                event.currentTarget.releasePointerCapture(event.pointerId)
              }
            } catch {
              /* Synthetic pointer events have no active pointer to release. */
            }
            commitStroke()
          }}
          onPointerCancel={commitStroke}
          onPointerLeave={() => {
            if (drawingRef.current) commitStroke()
          }}
        />
        {!hasInk && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1 text-center">
            <p className="text-[13px] font-semibold text-[#94A3B8]">Sign here</p>
            <p className="px-6 text-[11px] leading-5 text-[#94A3B8]">Use your finger, stylus, mouse, or laptop touchpad.</p>
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-col-reverse items-stretch gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-[#64748B]">
          This is your digital signature. Please ensure that your signature is clearly visible before proceeding.
        </p>
        <button
          type="button"
          onClick={clear}
          disabled={!hasInk}
          className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 text-[13px] font-semibold text-[#334155] transition hover:border-[#CBD5E1] hover:bg-[#F1F5F9] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          <Eraser className="h-4 w-4" />
          Clear Signature
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-2 text-xs font-medium text-[#DC2626]">
          {error}
        </p>
      )}
    </div>
  )
}

import { useRef, useState } from 'react'
import { ImagePlus, RefreshCw, Trash2, Upload } from 'lucide-react'
import type { StudentType } from '../../types/registration'

const MAX_BYTES = 5 * 1024 * 1024
const ALLOWED_EXTENSIONS = /\.(jpe?g|png)$/i
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png']

type PhotoUploadProps = {
  studentType: Exclude<StudentType, ''>
  file: File | null
  previewUrl: string
  onSelect: (file: File) => void
  onRemove: () => void
  error?: string
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

/** Reads the file through an <img> so corrupt or unreadable images are rejected. */
function canDecodeImage(file: File) {
  return new Promise<boolean>((resolve) => {
    const url = URL.createObjectURL(file)
    const image = new Image()
    const finish = (ok: boolean) => {
      URL.revokeObjectURL(url)
      resolve(ok)
    }
    image.onload = () => finish(image.naturalWidth > 0 && image.naturalHeight > 0)
    image.onerror = () => finish(false)
    image.src = url
  })
}

async function validatePhoto(file: File) {
  const mime = file.type.toLowerCase()
  const hasAllowedMime = ALLOWED_MIME_TYPES.includes(mime)
  const hasAllowedExtension = ALLOWED_EXTENSIONS.test(file.name)
  if (!hasAllowedMime || !hasAllowedExtension) {
    return 'Invalid file format. Please upload a JPG, JPEG, or PNG image.'
  }
  if (file.size > MAX_BYTES) {
    return 'File size exceeds the 5 MB limit. Please select a smaller image.'
  }
  const readable = await canDecodeImage(file)
  if (!readable) return 'Unable to read this image. Please upload another file.'
  return null
}

export function PhotoUpload({ studentType, file, previewUrl, onSelect, onRemove, error }: PhotoUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [fileError, setFileError] = useState('')
  const [dragActive, setDragActive] = useState(false)
  const [checking, setChecking] = useState(false)

  const isOldStudent = studentType === 'OLD'
  const message = fileError || error

  const openPicker = () => inputRef.current?.click()

  const acceptFile = async (candidate: File | undefined) => {
    if (!candidate) return
    setChecking(true)
    const problem = await validatePhoto(candidate)
    setChecking(false)
    if (problem) {
      setFileError(problem)
      return
    }
    setFileError('')
    onSelect(candidate)
  }

  return (
    <section
      id="photo-upload"
      className={`rounded-xl border bg-white p-4 sm:p-5 ${error ? 'border-[#DC2626]' : 'border-[#E2E8F0]'}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-[#172554]">
          {isOldStudent ? 'Update Student Formal Picture' : 'Student Formal Picture'}
        </h3>
        {isOldStudent && (
          <span className="rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#92400E] uppercase">
            Will replace your previous photo
          </span>
        )}
      </div>
      <p className="mt-1 max-w-3xl text-sm leading-6 text-[#64748B]">
        {isOldStudent
          ? 'Please upload your updated formal 1x1 ID picture to replace your previously submitted student photo. Ensure that your latest photo is clear and follows the institution’s identification photo requirements.'
          : 'Please upload your recent formal 1x1 ID picture. Make sure your photo is clear, properly centered, and follows the institution’s identification photo requirements.'}
      </p>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,.jpg,.jpeg,.png"
        className="sr-only"
        onChange={(event) => {
          const candidate = event.target.files?.[0]
          event.target.value = ''
          void acceptFile(candidate)
        }}
      />

      {file && previewUrl ? (
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="relative w-36 shrink-0 sm:w-40">
            <div className="aspect-square w-full overflow-hidden rounded-lg border border-[#CBD5E1] bg-[#F1F5F9]">
              <img src={previewUrl} alt="Preview of your formal 1x1 ID picture" className="h-full w-full object-cover" />
            </div>
            <span className="mt-1.5 block text-center text-[10px] font-semibold tracking-[0.12em] text-[#64748B] uppercase">
              1 × 1 preview
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[#1E293B]">{file.name}</p>
            <p className="mt-0.5 text-xs text-[#64748B]">{formatFileSize(file.size)} · selected in this browser tab</p>
            <p className="mt-2 text-xs leading-5 text-[#64748B]">
              {isOldStudent
                ? 'This image will be used as your updated student picture for this pre-registration.'
                : 'This image will be used as your formal student picture for this pre-registration.'}
            </p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={openPicker}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 text-[13px] font-semibold text-[#334155] transition hover:border-[#CBD5E1] hover:bg-[#F1F5F9]"
              >
                <RefreshCw className="h-4 w-4" />
                Change Photo
              </button>
              <button
                type="button"
                onClick={() => {
                  setFileError('')
                  onRemove()
                }}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#FECACA] bg-white px-4 text-[13px] font-semibold text-[#B91C1C] transition hover:bg-[#FEF2F2]"
              >
                <Trash2 className="h-4 w-4" />
                Remove Photo
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={openPicker}
          onDragOver={(event) => {
            event.preventDefault()
            setDragActive(true)
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(event) => {
            event.preventDefault()
            setDragActive(false)
            void acceptFile(event.dataTransfer.files?.[0])
          }}
          className={`mt-4 flex w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-4 py-8 text-center transition ${
            dragActive
              ? 'border-[#1565C0] bg-[#EFF6FF]'
              : fileError || error
                ? 'border-[#DC2626] bg-[#FEF2F2]'
                : 'border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#1565C0] hover:bg-[#EFF6FF]'
          }`}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1565C0] shadow-[0_1px_2px_rgba(15,23,42,0.08)]">
            {checking ? <Upload className="h-5 w-5 animate-pulse" /> : <ImagePlus className="h-5 w-5" />}
          </span>
          <span className="text-sm font-semibold text-[#172554]">
            {checking ? 'Checking your photo…' : 'Click to upload or drag and drop your photo here.'}
          </span>
          <span className="text-xs text-[#64748B]">Accepted formats: JPG, JPEG, PNG · Maximum file size: 5 MB</span>
          <span className="text-xs text-[#64748B]">Recommended: formal 1x1 ID picture, square image (at least 600 × 600 px)</span>
        </button>
      )}

      <p className="mt-2 text-xs text-[#64748B]">
        Required — you cannot continue to the next step until a formal 1x1 ID picture is uploaded.
      </p>

      {message && (
        <p role="alert" className="mt-2 flex items-start gap-2 text-xs font-medium text-[#DC2626]">
          {message}
        </p>
      )}
    </section>
  )
}

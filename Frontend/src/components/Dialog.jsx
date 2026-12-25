import { useEffect, useRef } from 'react'

// The browser's own modal: it traps focus, closes on Escape and gives focus back
const Dialog = ({ open, onClose, label, className = '', children }) => {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!open) return
    dialog.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.documentElement.style.overflow = ''
    }
  }, [open])

  if (!open) return null
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => e.target === ref.current && onClose()}
      className='m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent text-ink backdrop:bg-ink/45 backdrop:animate-[fade_.35s_ease]'
    >
      <div className={`overflow-y-auto bg-white ${className}`}>{children}</div>
    </dialog>
  )
}

export default Dialog

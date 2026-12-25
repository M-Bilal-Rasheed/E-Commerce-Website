import { useEffect, useRef } from 'react'

const ConfirmDialog = ({ title, text, confirm, busy, onConfirm, onCancel }) => {
  const ref = useRef(null)
  useEffect(() => { ref.current.showModal() }, [])

  return (
    <dialog ref={ref} aria-labelledby='confirm-title' onCancel={(e) => { e.preventDefault(); onCancel() }} className='pop-in m-auto w-[min(92vw,26rem)] rounded-xl bg-white p-7 text-ink backdrop:bg-ink/50'>
      <h2 id='confirm-title' className='text-xl font-semibold'>{title}</h2>
      <p className='mb-7 mt-2 text-muted'>{text}</p>
      <div className='flex justify-end gap-3'>
        <button type='button' className='btn btn-line' onClick={onCancel}>Keep it</button>
        <button type='button' className='btn btn-danger' disabled={busy} onClick={onConfirm}>{confirm}</button>
      </div>
    </dialog>
  )
}

export default ConfirmDialog

import { useEffect, useRef, type ReactNode } from 'react'
import styles from './Modal.module.css'

export type ModalProps = {
  isOpen: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

export function Modal({ isOpen, title, children, onClose }: ModalProps) {
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handleOnClose = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && onCloseRef.current()) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleOnClose)
    return () => {
      window.removeEventListener('keydown', handleOnClose)
    }
  }, [isOpen, onClose])

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  if (!isOpen) {
    return null
  }

  return (
    <div data-testid='modal-backdrop' className={styles.backdrop} onClick={handleBackdropClick}>
      <div role='dialog' aria-modal='true' className={styles.dialog} aria-labelledby='modal-title'>
        <header className={styles.header}>
          <h2 id='modal-title' className={styles.title}>
            {title}
          </h2>
          <button type='button' className={styles.closeButton} onClick={onClose}>
            Close dialog
          </button>
        </header>
        <div data-testid='modal-body' className={styles.body}>
          {children}
        </div>
      </div>
    </div>
  )
}

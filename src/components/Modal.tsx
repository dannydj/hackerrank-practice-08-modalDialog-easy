import { useEffect, type ReactNode } from 'react'
import styles from './Modal.module.css'

export type ModalProps = {
  isOpen: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

export function Modal(_props: ModalProps) {
  const { isOpen, title, children, onClose } = _props

  if (!isOpen) {
    return null
  }

  useEffect(() => {
    const handleOnclose = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleOnclose)
    return () => {
      window.removeEventListener('keydown', handleOnclose)
    }
  }, [])

  const onBackdropClicked = (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    event.preventDefault()
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  return (
    <div data-testid='modal-backdrop' className={styles.backdrop} onClick={onBackdropClicked}>
      <div role='dialog' aria-modal={true} className={styles.dialog} aria-labelledby='modal-title'>
        <div className={styles.header}>
          <h2 id='modal-title' className={styles.title}>
            {title}
          </h2>
        </div>
        <div data-testid='modal-body' className={styles.body}>
          {children}
        </div>
        <button aria-label='Close dialog' className={styles.closeButton} onClick={onClose}>
          Close dialog
        </button>
      </div>
    </div>
  )
}

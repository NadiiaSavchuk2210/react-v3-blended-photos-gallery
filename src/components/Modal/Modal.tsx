import { createPortal } from "react-dom";
import styled from "./Modal.module.css";
import { useEffect, useRef } from "react";
import FocusLock from 'react-focus-lock';

interface ModalProps {
  onClose: () => void;
  children: React.ReactNode
}

export default function Modal({ onClose, children }: ModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden';


    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    }

  }, [onClose])


  return (
    createPortal(
      <div className={styled.backdrop} onClick={handleBackdropClick}>
        <FocusLock returnFocus={true}>
          <div className={styled.modal} role="dialog" aria-modal="true">
            <button className={styled.closeButton}
              aria-label="Close modal"
              onClick={onClose}
              ref={closeBtnRef}
              autoFocus>
              &times;
            </button>
            {children}
          </div>
        </FocusLock>
      </div>, document.body)
  );
}

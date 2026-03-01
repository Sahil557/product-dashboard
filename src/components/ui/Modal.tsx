import type { ReactNode, MouseEvent } from 'react';
import { useEffect } from 'react';
import { twMerge } from 'tailwind-merge';
import { Button, Icon, Row, Typography } from './index';

interface ModalProps {
  bodyRef?: React.Ref<HTMLDivElement>;
  buttonText?: string;
  title?: string;
  children: ReactNode;
  showFooter?: boolean;
  showAccept?: boolean;
  showDecline?: boolean;
  acceptText?: string;
  declineText?: string;
  acceptClass?: string;
  declineClass?: string;
  onAccept?: () => void;
  onDecline?: () => void;
  className?: string;
  showShadow?: boolean;
  acceptDisabled?: boolean;
  closeOnBackdropClick?: boolean;
}

const Modal: React.FC<ModalProps> = ({
  bodyRef,
  title = 'Modal Title',
  children,
  showFooter = true,
  showAccept = true,
  showDecline = true,
  acceptText = 'Accept',
  declineText = 'Cancel',
  acceptClass = '',
  declineClass = '',
  acceptDisabled,
  onAccept = () => {},
  onDecline = () => {},
  className = '',
  showShadow = false,
  closeOnBackdropClick = false,
}) => {

  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, []);

  const handleBackgroundClick = (e: MouseEvent<HTMLDivElement>) => {
    if (closeOnBackdropClick && e.currentTarget === e.target) {
      onDecline();
    }
  };

  const handleAccept = () => onAccept();
  const handleDecline = () => onDecline();

  return (
    <div
      className="fixed h-full inset-0 z-50 flex items-center justify-center bg-abyss/50 bg-opacity-50"
      aria-modal="true"
      role="dialog"
      onClick={handleBackgroundClick}
    >
      <div
        className={twMerge(
          'relative w-full max-w-lg max-h-[90vh] overflow-hidden bg-surface border rounded-lg shadow px-4 py-3',
          className,
          showShadow && 'p-0'
        )}
      >
        <Row className={twMerge('sticky top-0 z-10 pb-2', showShadow && 'shadow p-4')}>
          <Typography variant="base" weight="medium">
            {title}
          </Typography>
          <span className="bg-shell p-1 rounded-full">
            <Icon
              size={16}
              name="Cancel01Icon"
              onClick={handleDecline}
              className="cursor-pointer text-primary hover:text-literal"
            />
          </span>
        </Row>

        <div
          ref={bodyRef}
          className={twMerge(
            'overflow-y-auto py-2 px-1 max-h-[calc(90vh-120px)]',
            showShadow && 'px-4'
          )}
        >
          {children}
        </div>

        {showFooter && (
          <Row
            className={twMerge(
              'sticky bottom-0 z-10 pt-2 justify-end gap-2',
              showShadow && 'pb-4 pr-4'
            )}
          >
            {showDecline && (
              <Button
                onClick={handleDecline}
                className={twMerge('px-8', declineClass)}
                variant="outlined"
                size="sm"
              >
                {declineText}
              </Button>
            )}
            {showAccept && (
              <Button
                onClick={handleAccept}
                className={twMerge('px-8 border border-foreground', acceptClass)}
                disabled={acceptDisabled}
                size="sm"
              >
                {acceptText}
              </Button>
            )}
          </Row>
        )}
      </div>
    </div>
  );
};

export default Modal;
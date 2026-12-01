import { useState, useRef, useEffect } from 'react';

const DEFAULT_SPEED_MS = 12;

export interface ExpandAllCommand {
  open: boolean;
  version: number;
}

export const useTypewriterEffect = (
  text: string,
  speed = DEFAULT_SPEED_MS,
  expandAllCommand?: ExpandAllCommand
) => {
  const [isOpen, setIsOpen] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isOpen && displayedText === '') {
      setIsTyping(true);
      let i = 0;
      intervalRef.current = setInterval(() => {
        i++;
        setDisplayedText(text.slice(0, i));
        if (i >= text.length) {
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
          }
          setIsTyping(false);
        }
      }, speed);
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
    // comment on next line supresses a fals positive for displayedText and text/speed, it is necessary.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handleToggle = () => {
    if (!isOpen) {
      setDisplayedText('');
    }
    setIsOpen((prev) => !prev);
  };

  const openInstantly = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsTyping(false);
    setDisplayedText(text);
    setIsOpen(true);
  };

  const closeInstantly = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsTyping(false);
    setDisplayedText('');
    setIsOpen(false);
  };

  useEffect(() => {
    if (!expandAllCommand || expandAllCommand.version === 0) {
      return;
    }
    if (expandAllCommand.open) {
      openInstantly();
    } else {
      closeInstantly();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expandAllCommand]);

  return { isOpen, displayedText, isTyping, handleToggle };
};

import { createElement, useCallback, useEffect, useMemo, useRef, useState } from 'react';

export function TextType({
  text,
  as: Component = 'div',
  typingSpeed = 50,
  initialDelay = 0,
  pauseDuration = 2000,
  deletingSpeed = 30,
  loop = true,
  className = '',
  showCursor = true,
  hideCursorWhileTyping = false,
  cursorCharacter = '|',
  cursorClassName = '',
  cursorBlinkDuration = 0.8,
  textColors = [],
  variableSpeed,
  startOnVisible = false,
  reverseMode = false,
  onSentenceComplete,
  ...props
}) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(!startOnVisible);
  const textArray = useMemo(() => (Array.isArray(text) ? text : [text]), [text]);
  const containerRef = useRef(null);
  const completedSentenceRef = useRef(false);

  const getTypingSpeed = useCallback(() => {
    if (!variableSpeed) return typingSpeed;
    return Math.random() * (variableSpeed.max - variableSpeed.min) + variableSpeed.min;
  }, [typingSpeed, variableSpeed]);

  useEffect(() => {
    if (!startOnVisible || !containerRef.current) return undefined;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      });
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [startOnVisible]);

  useEffect(() => {
    if (!isVisible || textArray.length === 0) return undefined;

    const currentText = textArray[currentTextIndex] ?? '';
    const processedText = reverseMode ? currentText.split('').reverse().join('') : currentText;
    let timeout;

    if (isDeleting) {
      if (displayedText.length === 0) {
        completedSentenceRef.current = false;
        setIsDeleting(false);
        setCurrentCharIndex(0);
        setCurrentTextIndex((previousIndex) => (previousIndex + 1) % textArray.length);
      } else {
        timeout = window.setTimeout(() => {
          setDisplayedText((previousText) => previousText.slice(0, -1));
        }, deletingSpeed);
      }
    } else if (currentCharIndex < processedText.length) {
      timeout = window.setTimeout(
        () => {
          setDisplayedText((previousText) => previousText + processedText[currentCharIndex]);
          setCurrentCharIndex((previousIndex) => previousIndex + 1);
        },
        currentCharIndex === 0 && displayedText.length === 0 ? initialDelay : getTypingSpeed(),
      );
    } else if (loop || currentTextIndex < textArray.length - 1) {
      if (!completedSentenceRef.current) {
        completedSentenceRef.current = true;
        onSentenceComplete?.(currentText, currentTextIndex);
      }

      timeout = window.setTimeout(() => {
        setIsDeleting(true);
      }, pauseDuration);
    } else if (!completedSentenceRef.current) {
      completedSentenceRef.current = true;
      onSentenceComplete?.(currentText, currentTextIndex);
    }

    return () => window.clearTimeout(timeout);
  }, [
    currentCharIndex,
    currentTextIndex,
    deletingSpeed,
    displayedText,
    getTypingSpeed,
    initialDelay,
    isDeleting,
    isVisible,
    loop,
    onSentenceComplete,
    pauseDuration,
    reverseMode,
    textArray,
  ]);

  const currentColor = textColors[currentTextIndex % textColors.length];
  const shouldHideCursor =
    hideCursorWhileTyping && (currentCharIndex < (textArray[currentTextIndex] ?? '').length || isDeleting);

  return createElement(
    Component,
    {
      ref: containerRef,
      className: `inline-block whitespace-pre-wrap tracking-tight ${className}`,
      ...props,
    },
    <span className="inline" style={{ color: currentColor || 'inherit' }}>
      {displayedText}
    </span>,
    showCursor && (
      <span
        className={`text-type-cursor ml-1 inline-block ${shouldHideCursor ? 'hidden' : ''} ${cursorClassName}`}
        style={{ animationDuration: `${cursorBlinkDuration}s` }}
      >
        {cursorCharacter}
      </span>
    ),
  );
}

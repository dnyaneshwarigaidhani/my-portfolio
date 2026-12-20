import { useEffect, useState } from "react";

/**
 * TypewriterText — cycles through an array of `words`, typing and
 * deleting each one like the ESDS hero banner.
 *
 * Props:
 *  words     - array of strings to cycle through
 *  speed     - ms per character while typing   (default 90)
 *  deleteSpeed - ms per character while deleting (default 50)
 *  pause     - ms to hold the completed word   (default 1800)
 *  className - additional className for the span
 *  style     - inline style
 */
export default function TypewriterText({
  words = [],
  speed = 90,
  deleteSpeed = 50,
  pause = 1800,
  className = "",
  style = {},
}) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    if (!words.length) return;
    const current = words[wordIdx % words.length];

    // cursor blink
    const blinkTimer = setInterval(() => setBlink((b) => !b), 530);

    const tick = () => {
      if (isDeleting) {
        setDisplay((d) => d.slice(0, -1));
        if (display.length <= 1) {
          setIsDeleting(false);
          setWordIdx((i) => (i + 1) % words.length);
        }
      } else {
        setDisplay(current.slice(0, display.length + 1));
        if (display.length + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), pause);
          clearInterval(blinkTimer);
          return;
        }
      }
    };

    const timer = setTimeout(tick, isDeleting ? deleteSpeed : speed);
    return () => {
      clearTimeout(timer);
      clearInterval(blinkTimer);
    };
  }, [display, isDeleting, wordIdx, words, speed, deleteSpeed, pause]);

  return (
    <span className={className} style={style}>
      {display}
      <span
        style={{
          opacity: blink ? 1 : 0,
          transition: "opacity 0.1s",
          marginLeft: 2,
          color: "#E9B769",
        }}
      >
        |
      </span>
    </span>
  );
}

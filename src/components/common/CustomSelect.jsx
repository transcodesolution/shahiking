"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { FaCheck } from "react-icons/fa6";
import { IoIosArrowDown } from "react-icons/io";

const MENU_ESTIMATED_HEIGHT = 248;

const VARIANT_STYLES = {
  compact: {
    trigger:
      "mt-1.5 rounded-xl px-2.5 py-1.5 sm:px-3 sm:py-2 text-xs sm:text-sm gap-2",
    closed:
      "border-[#E5DEC9] bg-[#FCFBF8] hover:border-primary/60 hover:bg-white",
    open: "border-primary bg-white ring-2 ring-primary/15 shadow-xs",
    menu: "min-w-full w-max max-w-[min(19rem,calc(100vw-3rem))]",
    option: "px-2.5 py-2 text-xs sm:text-sm",
  },
  form: {
    trigger: "mt-1.5 rounded-xl px-4 py-3 text-sm gap-3",
    closed: "border-[#E7DDBE] bg-white hover:border-primary/60",
    open: "border-primary bg-white ring-2 ring-primary/15 shadow-xs",
    menu: "w-full",
    option: "px-3 py-2.5 text-sm",
  },
};

export default function CustomSelect({
  id,
  name,
  value = "",
  onChange,
  options = [],
  placeholder = "Select an option",
  ariaLabel,
  ariaLabelledBy,
  required = false,
  disabled = false,
  variant = "compact",
  menuAlign = "left",
  onOpenChange,
  className = "",
}) {
  const generatedId = useId();
  const triggerId = id || `${generatedId}-trigger`;
  const listboxId = `${generatedId}-listbox`;

  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [openUpward, setOpenUpward] = useState(false);

  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const optionRefs = useRef([]);
  const onOpenChangeRef = useRef(onOpenChange);

  useEffect(() => {
    onOpenChangeRef.current = onOpenChange;
  }, [onOpenChange]);

  const normalizedOptions = useMemo(
    () =>
      options.map((opt) =>
        typeof opt === "object" && opt !== null
          ? { label: String(opt.label), value: String(opt.value) }
          : { label: String(opt), value: String(opt) },
      ),
    [options],
  );

  const selectedIndex = normalizedOptions.findIndex(
    (opt) => opt.value === value,
  );
  const selectedOption =
    selectedIndex >= 0 ? normalizedOptions[selectedIndex] : null;
  const styles = VARIANT_STYLES[variant] || VARIANT_STYLES.compact;

  const updateOpen = (nextOpen) => {
    setIsOpen(nextOpen);
    onOpenChange?.(nextOpen);
  };

  const openMenu = (initialIndex) => {
    if (disabled || normalizedOptions.length === 0) return;

    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect) {
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      setOpenUpward(
        spaceBelow < MENU_ESTIMATED_HEIGHT && spaceAbove > spaceBelow,
      );
    }

    const fallbackIndex = selectedIndex >= 0 ? selectedIndex : 0;
    setHighlightedIndex(
      typeof initialIndex === "number" ? initialIndex : fallbackIndex,
    );
    updateOpen(true);
  };

  const closeMenu = ({ restoreFocus = false } = {}) => {
    updateOpen(false);
    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  };

  const handleSelect = (option) => {
    onChange?.(option.value);
    closeMenu({ restoreFocus: true });
  };

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) {
        setIsOpen(false);
        onOpenChangeRef.current?.(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || highlightedIndex < 0) return;
    optionRefs.current[highlightedIndex]?.scrollIntoView({
      block: "nearest",
    });
  }, [isOpen, highlightedIndex]);

  const handleKeyDown = (event) => {
    if (disabled || normalizedOptions.length === 0) return;

    switch (event.key) {
      case "ArrowDown": {
        event.preventDefault();
        if (!isOpen) {
          openMenu(selectedIndex >= 0 ? selectedIndex : 0);
        } else {
          setHighlightedIndex((prev) =>
            prev < normalizedOptions.length - 1 ? prev + 1 : 0,
          );
        }
        break;
      }
      case "ArrowUp": {
        event.preventDefault();
        if (!isOpen) {
          openMenu(
            selectedIndex >= 0 ? selectedIndex : normalizedOptions.length - 1,
          );
        } else {
          setHighlightedIndex((prev) =>
            prev > 0 ? prev - 1 : normalizedOptions.length - 1,
          );
        }
        break;
      }
      case "Home": {
        if (isOpen) {
          event.preventDefault();
          setHighlightedIndex(0);
        }
        break;
      }
      case "End": {
        if (isOpen) {
          event.preventDefault();
          setHighlightedIndex(normalizedOptions.length - 1);
        }
        break;
      }
      case "Enter":
      case " ": {
        event.preventDefault();
        if (!isOpen) {
          openMenu();
        } else if (
          highlightedIndex >= 0 &&
          normalizedOptions[highlightedIndex]
        ) {
          handleSelect(normalizedOptions[highlightedIndex]);
        }
        break;
      }
      case "Escape": {
        if (isOpen) {
          event.preventDefault();
          event.stopPropagation();
          closeMenu({ restoreFocus: true });
        }
        break;
      }
      case "Tab": {
        if (isOpen) {
          closeMenu();
        }
        break;
      }
      default: {
        if (
          event.key.length === 1 &&
          !event.ctrlKey &&
          !event.metaKey &&
          !event.altKey
        ) {
          const query = event.key.toLowerCase();
          const start = isOpen ? highlightedIndex + 1 : 0;
          const ordered = [
            ...normalizedOptions.slice(start),
            ...normalizedOptions.slice(0, start),
          ];
          const match = ordered.find((opt) =>
            opt.label.toLowerCase().startsWith(query),
          );
          if (match) {
            const matchIdx = normalizedOptions.indexOf(match);
            if (!isOpen) {
              openMenu(matchIdx);
            } else {
              setHighlightedIndex(matchIdx);
            }
          }
        }
      }
    }
  };

  const activeDescendantId =
    isOpen && highlightedIndex >= 0
      ? `${listboxId}-option-${highlightedIndex}`
      : undefined;

  return (
    <div
      ref={containerRef}
      className={`relative w-full min-w-0 ${isOpen ? "z-40" : ""} ${className}`}
      onKeyDown={handleKeyDown}
    >
      {name && <input type="hidden" name={name} value={value} />}

      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        disabled={disabled}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-activedescendant={activeDescendantId}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-required={required}
        onClick={() => (isOpen ? closeMenu() : openMenu())}
        className={`flex w-full min-w-0 items-center justify-between border text-left outline-none transition-all duration-200 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer ${styles.trigger} ${isOpen ? styles.open : styles.closed}`}
      >
        <span
          className={`min-w-0 flex-1 truncate ${
            selectedOption
              ? "font-medium text-[#0E0E0E]"
              : "font-normal text-[#8C877A]"
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>

        <IoIosArrowDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-primary" : "rotate-0 text-[#7C7C7E]"
          }`}
        />
      </button>

      {isOpen && (
        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={ariaLabelledBy || triggerId}
          aria-label={ariaLabel}
          className={`custom-scrollbar absolute z-50 max-h-60 overflow-y-auto rounded-xl border border-[#E5DEC9] bg-white p-1.5 shadow-[0_14px_34px_-8px_rgba(124,96,19,0.22),0_4px_12px_-2px_rgba(0,0,0,0.06)] ${
            menuAlign === "right" ? "right-0" : "left-0"
          } ${
            openUpward
              ? "bottom-full mb-1.5 origin-bottom"
              : "top-full mt-1.5 origin-top"
          } ${styles.menu}`}
        >
          {normalizedOptions.map((option, index) => {
            const isSelected = option.value === value;
            const isHighlighted = index === highlightedIndex;

            return (
              <li
                key={option.value}
                id={`${listboxId}-option-${index}`}
                ref={(el) => {
                  optionRefs.current[index] = el;
                }}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setHighlightedIndex(index)}
                onMouseDown={(event) => {
                  // Keep focus flow smooth and select on click before blur.
                  event.preventDefault();
                }}
                onClick={() => handleSelect(option)}
                className={`flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-lg transition-colors duration-150 ${styles.option} ${
                  isSelected
                    ? "bg-[#F5F3EC] font-semibold text-primary"
                    : isHighlighted
                      ? "bg-[#F5F3EC] font-medium text-[#0E0E0E]"
                      : "font-normal text-[#262420]"
                }`}
              >
                <span className="truncate">{option.label}</span>
                {isSelected && (
                  <FaCheck
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-primary"
                  />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

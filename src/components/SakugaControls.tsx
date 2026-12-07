import React, { useEffect, useRef } from 'react';
import type {
  SakugaButtonElement,
  SakugaCheckboxElement,
  SakugaProgressElement,
  SakugaToastElement,
  SakugaToggleElement,
} from '../types';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'sakuga-button': React.DetailedHTMLProps<
        React.HTMLAttributes<SakugaButtonElement> & {
          variant?: 'primary' | 'secondary';
          type?: 'button' | 'submit' | 'reset';
          disabled?: boolean;
        },
        SakugaButtonElement
      >;
      'sakuga-toggle': React.DetailedHTMLProps<
        React.HTMLAttributes<SakugaToggleElement> & {
          label?: string;
          checked?: boolean;
          disabled?: boolean;
          name?: string;
        },
        SakugaToggleElement
      >;
      'sakuga-checkbox': React.DetailedHTMLProps<
        React.HTMLAttributes<SakugaCheckboxElement> & {
          checked?: boolean;
          disabled?: boolean;
          name?: string;
        },
        SakugaCheckboxElement
      >;
      'sakuga-progress': React.DetailedHTMLProps<
        React.HTMLAttributes<SakugaProgressElement> & {
          label?: string;
          value?: number;
          'done-label'?: string;
        },
        SakugaProgressElement
      >;
      'sakuga-tooltip': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          text?: string;
          label?: string;
        },
        HTMLElement
      >;
      'sakuga-toast': React.DetailedHTMLProps<
        React.HTMLAttributes<SakugaToastElement> & {
          duration?: number;
          message?: string;
        },
        SakugaToastElement
      >;
    }
  }
}

interface SakugaButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  onClick?: () => void;
  showDone?: boolean;
  style?: React.CSSProperties;
  className?: string;
}

export const SakugaButton: React.FC<SakugaButtonProps> = ({
  children,
  variant = 'primary',
  disabled = false,
  onClick,
  showDone = false,
  style,
  className,
}) => {
  const ref = useRef<SakugaButtonElement | null>(null);
  const onClickRef = useRef(onClick);
  onClickRef.current = onClick;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleClick = () => {
      onClickRef.current?.();
    };
    el.addEventListener('click', handleClick);
    return () => el.removeEventListener('click', handleClick);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.disabled = disabled;
  }, [disabled]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !showDone) return;
    const timer = window.setTimeout(() => {
      if (typeof el.done === 'function') {
        el.done(1600);
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [showDone]);

  return (
    <sakuga-button
      ref={ref}
      variant={variant === 'secondary' ? 'secondary' : undefined}
      style={style}
      className={className}
    >
      {children}
    </sakuga-button>
  );
};

interface SakugaToggleProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export const SakugaToggle: React.FC<SakugaToggleProps> = ({ label, checked, onChange }) => {
  const ref = useRef<SakugaToggleElement | null>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleChange = () => {
      onChangeRef.current(Boolean(el.checked));
    };
    el.addEventListener('change', handleChange);
    return () => el.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (Boolean(el.checked) !== checked) {
      el.checked = checked;
    }
  }, [checked]);

  return <sakuga-toggle ref={ref} label={label} />;
};

interface SakugaCheckboxProps {
  children: React.ReactNode;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
  style?: React.CSSProperties;
}

export const SakugaCheckbox: React.FC<SakugaCheckboxProps> = ({
  children,
  checked,
  disabled = false,
  onChange,
  style,
}) => {
  const ref = useRef<SakugaCheckboxElement | null>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleChange = () => {
      onChangeRef.current(Boolean(el.checked));
    };
    el.addEventListener('change', handleChange);
    return () => el.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (Boolean(el.checked) !== checked) {
      el.checked = checked;
    }
    el.disabled = disabled;
  }, [checked, disabled]);

  return (
    <sakuga-checkbox ref={ref} style={style}>
      {children}
    </sakuga-checkbox>
  );
};

interface SakugaProgressProps {
  label: string;
  value: number;
  initialValue?: number;
  animateDelayMs?: number;
  doneLabel?: string;
  style?: React.CSSProperties;
}

export const SakugaProgress: React.FC<SakugaProgressProps> = ({
  label,
  value,
  initialValue,
  animateDelayMs = 260,
  doneLabel = 'Clear!',
  style,
}) => {
  const ref = useRef<SakugaProgressElement | null>(null);
  const mountedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const target = Math.max(0, Math.min(1, value));
    let timer: number | undefined;
    let cancelled = false;

    const run = () => {
      if (cancelled) return;
      if (typeof el.set !== 'function') {
        el.setAttribute('value', String(target));
        return;
      }

      if (initialValue !== undefined) {
        // Replay mode (Centered 100% Stage Clear showcase)
        const start = Math.max(0, Math.min(1, initialValue));
        if (typeof el.reset === 'function') {
          el.reset();
        }
        el.set(start, true);
        if (target !== start) {
          timer = window.setTimeout(() => {
            if (!cancelled && typeof el.set === 'function') {
              el.set(target, false);
            }
          }, animateDelayMs);
        }
        return;
      }

      // Live stage mode: instant on first mount, animated on progress changes
      el.set(target, !mountedRef.current);
      mountedRef.current = true;
    };

    if (customElements.get('sakuga-progress')) {
      run();
    } else {
      customElements.whenDefined('sakuga-progress').then(run);
    }

    return () => {
      cancelled = true;
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [value, initialValue, animateDelayMs]);

  return (
    <sakuga-progress
      ref={ref}
      label={label}
      done-label={doneLabel}
      style={style}
    />
  );
};

interface SakugaTooltipProps {
  text: string;
  label?: string;
  children?: React.ReactNode;
}

export const SakugaTooltip: React.FC<SakugaTooltipProps> = ({
  text,
  label = 'Info',
  children,
}) => {
  return (
    <sakuga-tooltip text={text} label={label}>
      {children}
    </sakuga-tooltip>
  );
};

interface SakugaToastProps {
  toastRef: React.RefObject<SakugaToastElement | null>;
}

export const SakugaToastHost: React.FC<SakugaToastProps> = ({ toastRef }) => {
  return (
    <sakuga-toast
      ref={toastRef}
      duration={2.4}
      style={{
        position: 'fixed',
        left: '24px',
        bottom: '88px',
        zIndex: 70,
        pointerEvents: 'auto',
      }}
    />
  );
};

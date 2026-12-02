export interface ButtonProps {
  /** Visual weight. One primary per view. */
  variant?: 'primary' | 'secondary' | 'quiet';
  /** Renders an anchor instead of a button. */
  href?: string;
  /** Appends a right arrow. */
  arrow?: boolean;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}

export interface StatusPillProps {
  /** inplace: running today. onrequest: provided under NDA. planned: not yet. notheld: we do not claim it. */
  status: 'inplace' | 'onrequest' | 'planned' | 'notheld';
  /** Overrides the default word. Keep it short. */
  label?: string;
}

export interface CardProps {
  /** Mono label with the marigold marker. */
  eyebrow?: string;
  title?: string;
  children?: React.ReactNode;
}

export interface MetricTileProps {
  value: string;
  label: string;
  /** Where the figure comes from. Required in practice; a bracketed placeholder shows if omitted. */
  source: string;
}

export interface FieldProps {
  label: string;
  id?: string;
  type?: string;
  placeholder?: string;
  defaultValue?: string;
  hint?: string;
  /** Message explaining what went wrong and how to fix it. */
  error?: string;
  disabled?: boolean;
}

export interface CalloutProps {
  kind?: 'note' | 'caution';
  children: React.ReactNode;
}

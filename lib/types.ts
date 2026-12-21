/** A text in both interface languages. */
export interface L {
  en: string;
  es: string;
}

/** Link to an official source backing a piece of content. */
export interface Source {
  label: string;
  url: string;
}

/** One step drawn in a process diagram. */
export interface ProcessStep {
  /** Short label drawn in the box. */
  label: L;
  /** Who files, receives or signs it, drawn under the label. */
  who: L;
}

/** A column of steps in a process diagram. */
export interface ProcessPhase {
  title: L;
  /** Where or how the work happens. */
  where: L;
  steps: ProcessStep[];
}

import { ThemePreset } from '../models/layout.model';

export const DEFAULT_PRIMARY = '#db2777';
export const DANGER_COLOR = '#e5484d';

export const THEME_PRESETS: ThemePreset[] = [
  { id: 'green', label: 'theme.colors.green', hex: '#69be28' },
  { id: 'blue', label: 'theme.colors.blue', hex: '#2563eb' },
  { id: 'indigo', label: 'theme.colors.indigo', hex: '#4f46e5' },
  { id: 'purple', label: 'theme.colors.purple', hex: '#7c3aed' },
  { id: 'pink', label: 'theme.colors.pink', hex: DEFAULT_PRIMARY },
  { id: 'red', label: 'theme.colors.red', hex: '#dc2626' },
  { id: 'orange', label: 'theme.colors.orange', hex: '#ea580c' },
  { id: 'teal', label: 'theme.colors.teal', hex: '#0d9488' },
];

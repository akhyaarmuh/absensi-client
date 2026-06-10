import { type GroupBase, type StylesConfig } from 'react-select';

export interface SelectOption {
  value: string;
  label: string;
}

type SelectStyles<
  Option = SelectOption,
  IsMulti extends boolean = false,
  Group extends GroupBase<Option> = GroupBase<Option>,
> = StylesConfig<Option, IsMulti, Group>;

export const darkSelectStyles: SelectStyles = {
  // Wrapper utama
  control: (base, state) => ({
    ...base,
    background: 'rgba(255,255,255,0.06)',
    border: state.isFocused ? '1px solid rgba(56,189,248,0.6)' : '1px solid rgba(255,255,255,0.1)',
    borderRadius: '0.75rem', // rounded-xl
    boxShadow: state.isFocused ? '0 0 0 3px rgba(56,189,248,0.1)' : 'none',
    minHeight: '46px',
    cursor: 'pointer',
    transition: 'all 0.15s ease',
    '&:hover': {
      border: '1px solid rgba(255,255,255,0.2)',
    },
  }),

  // Teks yang diketik / placeholder
  input: (base) => ({
    ...base,
    color: '#fff',
    margin: 0,
    padding: 0,
  }),

  placeholder: (base) => ({
    ...base,
    color: '#475569', // slate-600
    fontSize: '0.875rem',
  }),

  // Nilai terpilih
  singleValue: (base) => ({
    ...base,
    color: '#fff',
    fontSize: '0.875rem',
  }),

  // Dropdown menu
  menu: (base) => ({
    ...base,
    background: '#0f172a',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '0.75rem',
    boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
    overflow: 'hidden',
    zIndex: 50,
  }),

  menuList: (base) => ({
    ...base,
    padding: '4px',
    '::-webkit-scrollbar': { width: '4px' },
    '::-webkit-scrollbar-track': { background: 'transparent' },
    '::-webkit-scrollbar-thumb': { background: 'rgba(255,255,255,0.1)', borderRadius: '4px' },
  }),

  // Setiap opsi di dropdown
  option: (base, state) => ({
    ...base,
    background: state.isSelected
      ? 'rgba(56,189,248,0.15)'
      : state.isFocused
        ? 'rgba(255,255,255,0.06)'
        : 'transparent',
    color: state.isSelected ? '#38bdf8' : '#cbd5e1',
    fontSize: '0.875rem',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    padding: '8px 12px',
    transition: 'background 0.1s ease',
  }),

  // Indikator separator (garis antara value dan chevron)
  indicatorSeparator: () => ({
    display: 'none', // hilangkan garis pemisah
  }),

  // Ikon chevron dropdown
  dropdownIndicator: (base, state) => ({
    ...base,
    color: state.isFocused ? '#38bdf8' : '#475569',
    transition: 'color 0.15s ease, transform 0.2s ease',
    transform: state.selectProps.menuIsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
    padding: '0 10px',
  }),

  // Clear button (jika isClearable)
  clearIndicator: (base) => ({
    ...base,
    color: '#475569',
    '&:hover': { color: '#f87171' },
    padding: '0 6px',
  }),

  // Wrapper value + input
  valueContainer: (base) => ({
    ...base,
    padding: '0 12px',
    gap: '4px',
  }),

  // Multi-select: tag tiap nilai terpilih
  multiValue: (base) => ({
    ...base,
    background: 'rgba(56,189,248,0.12)',
    borderRadius: '6px',
    border: '1px solid rgba(56,189,248,0.2)',
  }),

  multiValueLabel: (base) => ({
    ...base,
    color: '#38bdf8',
    fontSize: '0.75rem',
    padding: '2px 6px',
  }),

  multiValueRemove: (base) => ({
    ...base,
    color: '#38bdf8',
    borderRadius: '0 6px 6px 0',
    '&:hover': {
      background: 'rgba(248,113,113,0.15)',
      color: '#f87171',
    },
  }),

  // Ketika tidak ada opsi
  noOptionsMessage: (base) => ({
    ...base,
    color: '#475569',
    fontSize: '0.875rem',
  }),
};

export function darkSelectStylesWithError(isHasError: boolean): SelectStyles {
  return {
    ...darkSelectStyles,
    control: (base, state) => ({
      ...(darkSelectStyles.control?.(base, state) ?? base),
      border: isHasError
        ? '1px solid rgba(248,113,113,0.6)'
        : state.isFocused
          ? '1px solid rgba(56,189,248,0.6)'
          : '1px solid rgba(255,255,255,0.1)',
      boxShadow: isHasError
        ? '0 0 0 3px rgba(248,113,113,0.1)'
        : state.isFocused
          ? '0 0 0 3px rgba(56,189,248,0.1)'
          : 'none',
    }),
  };
}

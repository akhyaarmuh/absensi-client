export type SelectValue<TV = string, TL = string> = {
  value: TV;
  label: TL;
} | null;

export type SelectOptions<TV = string, TL = string> = {
  value: TV;
  label: TL;
}[];

const GENDERS = {
  male: 'Laki-laki',
  female: 'Perempuan',
} as const;

export type Gender = keyof typeof GENDERS;
export type GenderLabel = (typeof GENDERS)[keyof typeof GENDERS];

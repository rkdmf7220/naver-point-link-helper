import type { ChangeEvent } from 'react';
import { linkTextareaStyle } from '@/components/styles.css';

type IProps = {
  name: string;
  readonly?: boolean;
  value: string | string[];
  onChange?(e: ChangeEvent<HTMLTextAreaElement>): void;
};

export default function LinkTextarea({ name, readonly, value, onChange }: IProps) {
  return (
    <textarea
      name={name}
      readOnly={readonly}
      className={linkTextareaStyle}
      value={value}
      onChange={onChange}
    ></textarea>
  );
}

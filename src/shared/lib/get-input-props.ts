import type {UseFormRegisterReturn} from 'react-hook-form';

export const getInputProps = ({name, onChange, onBlur, ref}: UseFormRegisterReturn) => ({
  name,
  onChange,
  onBlur,
  ref,
});
import type { ReactNode } from "react";
import type { Control, UseFormRegister } from "react-hook-form";
import Checkbox from "./Checkbox";
import Input from "./Input";
import PasswordInput from "./PasswordInput";
import Select from "./Select";

export type BaseInputProps = {
  id: string;
  type: string;
  label?: string;
  placeholder?: string;
  required?: boolean;
  register: UseFormRegister<Record<string, unknown>>;
  control: Control<Record<string, unknown>>;
  options?: { label: string; value: string }[];
  error?: { message: string };
};

/**
 * Renderer map keyed by input `type`. Every renderer receives the
 * FULL field object so `label` (and any future field metadata)
 * never gets silently dropped like it used to be.
 */
const renderers: Record<string, (field: BaseInputProps) => ReactNode> = {
  text: (field) => (
    <Input
      id={field.id}
      type="text"
      label={field.label}
      placeholder={field.placeholder}
      required={field.required}
      {...field.register(field.id)}
    />
  ),

  email: (field) => (
    <Input
      id={field.id}
      type="email"
      label={field.label}
      placeholder={field.placeholder}
      required={field.required}
      {...field.register(field.id)}
    />
  ),

  password: (field) => (
    <PasswordInput
      id={field.id}
      label={field.label}
      placeholder={field.placeholder}
      required={field.required}
      {...field.register(field.id)}
    />
  ),

  checkbox: (field) => (
    <Checkbox
      id={field.id}
      label={field.label}
      required={field.required}
      {...field.register(field.id)}
    />
  ),

  select: (field) => (
    <Select
      id={field.id}
      label={field.label}
      options={field.options ?? []}
      required={field.required}
      register={field.register}
      errorMessage={field.error?.message}
    />
  ),
};

interface InputFactoryProps {
  field: BaseInputProps;
}

/**
 * Renders the right input component for a given field definition.
 *
 *   {loginFields.map((field) => (
 *     <InputFactory key={field.id} field={field} />
 *   ))}
 */
const InputFactory = ({ field }: InputFactoryProps) => {
  const render = renderers[field.type];

  if (!render) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        `InputFactory: no renderer registered for input type "${field.type}"`,
      );
    }
    return null;
  }

  return <>{render(field)}</>;
};

export default InputFactory;

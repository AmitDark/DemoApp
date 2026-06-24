import React from 'react';
import { View, ViewStyle } from 'react-native';
import { TextInput, HelperText } from 'react-native-paper';
import { Controller, useFormContext, FieldValues, FieldPath } from 'react-hook-form';

interface FormInputProps<T extends FieldValues> {
  name: FieldPath<T>;
  label: string;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  multiline?: boolean;
  numberOfLines?: number;
  disabled?: boolean;
  style?: ViewStyle;
}

export function FormInput<T extends FieldValues>({
  name,
  label,
  placeholder,
  secureTextEntry,
  keyboardType = 'default',
  multiline = false,
  numberOfLines,
  disabled = false,
  style,
}: FormInputProps<T>) {
  const { control, formState } = useFormContext<T>();
  const error = formState.errors[name];

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange, onBlur } }) => (
        <View style={style}>
          <TextInput
            label={label}
            placeholder={placeholder || label}
            value={value || ''}
            onChangeText={onChange}
            onBlur={onBlur}
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            multiline={multiline}
            numberOfLines={numberOfLines}
            editable={!disabled}
            mode="outlined"
            error={!!error}
          />
          {error && <HelperText type="error">{error.message as string}</HelperText>}
        </View>
      )}
    />
  );
}

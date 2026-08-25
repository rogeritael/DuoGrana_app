import * as yup from 'yup';

export const SignInSchema = yup.object({
  email: yup
    .string()
    .trim()
    .required('Email é obrigatório')
    .email('Email inválido'),

  password: yup
    .string()
    .required('Senha é obrigatória')
    .min(6, 'Senha deve ter pelo menos 6 caracteres')
    .matches(
      /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
      'Senha Inválida'
    ),
});

export type SignInSchemaProps = yup.InferType<typeof SignInSchema>;

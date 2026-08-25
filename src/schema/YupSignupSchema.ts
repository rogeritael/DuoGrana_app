import * as yup from 'yup';

export const SignUpSchema = yup.object({
  fullname: yup
    .string()
    .trim()
    .min(3, 'Nome deve ter pelo menos 3 caracteres')
    .required('Nome é obrigatório'),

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
      'Senha deve conter letra maiúscula, número e símbolo'
    ),

  confirmPassword: yup
    .string()
    .required('Confirmação de senha é obrigatória')
    .oneOf([yup.ref('password')], 'As senhas não coincidem'),
});

export type SignUpSchemaProps = yup.InferType<typeof SignUpSchema>;

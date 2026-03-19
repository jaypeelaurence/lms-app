import { FC, ReactNode } from 'react';

import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

interface FORM_PROPS {
  onSubmit: (data: any) => void;
  schema: any;
  defaultValues?: any;
  children:
    | ReactNode
    | ((methods: ReturnType<typeof useForm>) => React.ReactNode);
}

const Form: FC<FORM_PROPS> = ({
  children,
  onSubmit,
  schema,
  defaultValues,
}) => {
  const methods = useForm({
    resolver: zodResolver(schema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues,
  });

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-4">
        {typeof children === 'function' ? children(methods) : children}
      </form>
    </FormProvider>
  );
};

export default Form;

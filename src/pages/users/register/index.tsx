import useRegister from './useRegister';
import Card from './components/Card';
import Header from './components/Header';
import Form from './components/Form';

export const RegisterPage = () => {
  const formProps = useRegister();

  return (
    <Card>
      <Header />
      <Form {...formProps} />
    </Card>
  );
};

export default RegisterPage;

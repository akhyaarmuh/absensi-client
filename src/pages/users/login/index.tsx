import useLogin from './useLogin';
import Card from './components/Card';
import Header from './components/Header';
import Form from './components/Form';

export const LoginPage = () => {
  const formProps = useLogin();

  return (
    <Card>
      <Header />
      <Form {...formProps} />
    </Card>
  );
};

export default LoginPage;

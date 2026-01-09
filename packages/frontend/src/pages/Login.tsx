import { useAuth0 } from '@auth0/auth0-react';
import { Box, Button, Container, Heading, VStack, Text } from '@chakra-ui/react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const Login = () => {
  const { loginWithRedirect, isAuthenticated } = useAuth0();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  return (
    <Container maxW="container.sm" centerContent>
      <Box mt={20} p={8} borderWidth={1} borderRadius="lg" boxShadow="lg">
        <VStack spacing={6}>
          <Heading>Book Dashboard</Heading>
          <Text>Please sign in to manage your books</Text>
          <Button colorScheme="blue" size="lg" onClick={() => loginWithRedirect()}>
            Sign In
          </Button>
        </VStack>
      </Box>
    </Container>
  );
};

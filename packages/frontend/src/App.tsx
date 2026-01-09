import { ChakraProvider } from '@chakra-ui/react';
import { ApolloProvider } from '@apollo/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Auth0ProviderWithHistory } from './contexts/Auth0ProviderWithHistory';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { client } from './utils/apollo-client';

function App() {
  return (
    <ChakraProvider>
      <BrowserRouter>
        <Auth0ProviderWithHistory>
          <ApolloProvider client={client}>
            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<Login />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </ApolloProvider>
        </Auth0ProviderWithHistory>
      </BrowserRouter>
    </ChakraProvider>
  );
}

export default App;

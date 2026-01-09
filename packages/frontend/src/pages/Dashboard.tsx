import { useQuery, useMutation } from '@apollo/client';
import { useAuth0 } from '@auth0/auth0-react';
import {
  Box,
  Button,
  Container,
  Heading,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  IconButton,
  useDisclosure,
  HStack,
  Spinner,
  Center,
  useToast,
} from '@chakra-ui/react';
import { EditIcon, DeleteIcon, AddIcon } from '@chakra-ui/icons';
import { useState } from 'react';
import { GET_BOOKS, DELETE_BOOK } from '../graphql/queries';
import { BookModal } from '../components/BookModal';

interface Book {
  id: number;
  name: string;
  description: string;
}

export const Dashboard = () => {
  const { logout, user } = useAuth0();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const toast = useToast();

  const { data, loading, refetch } = useQuery(GET_BOOKS);
  const [deleteBook] = useMutation(DELETE_BOOK, {
    onCompleted: () => {
      toast({
        title: 'Book deleted',
        status: 'success',
        duration: 3000,
      });
      refetch();
    },
    onError: (error) => {
      toast({
        title: 'Error deleting book',
        description: error.message,
        status: 'error',
        duration: 3000,
      });
    },
  });

  const handleEdit = (book: Book) => {
    setSelectedBook(book);
    onOpen();
  };

  const handleCreate = () => {
    setSelectedBook(null);
    onOpen();
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      await deleteBook({ variables: { id } });
    }
  };

  const handleModalClose = () => {
    setSelectedBook(null);
    onClose();
    refetch();
  };

  if (loading) {
    return (
      <Center h="100vh">
        <Spinner size="xl" />
      </Center>
    );
  }

  return (
    <Container maxW="container.xl" py={8}>
      <HStack justify="space-between" mb={6}>
        <Heading>Book Dashboard</Heading>
        <HStack>
          <Box>Welcome, {user?.name}</Box>
          <Button onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}>
            Logout
          </Button>
        </HStack>
      </HStack>

      <Box mb={4}>
        <Button leftIcon={<AddIcon />} colorScheme="blue" onClick={handleCreate}>
          Add Book
        </Button>
      </Box>

      <Box borderWidth={1} borderRadius="lg" overflow="hidden">
        <Table variant="simple">
          <Thead>
            <Tr>
              <Th>ID</Th>
              <Th>Name</Th>
              <Th>Description</Th>
              <Th>Actions</Th>
            </Tr>
          </Thead>
          <Tbody>
            {data?.books?.map((book: Book) => (
              <Tr key={book.id}>
                <Td>{book.id}</Td>
                <Td>{book.name}</Td>
                <Td>{book.description}</Td>
                <Td>
                  <HStack spacing={2}>
                    <IconButton
                      aria-label="Edit book"
                      icon={<EditIcon />}
                      size="sm"
                      onClick={() => handleEdit(book)}
                    />
                    <IconButton
                      aria-label="Delete book"
                      icon={<DeleteIcon />}
                      size="sm"
                      colorScheme="red"
                      onClick={() => handleDelete(book.id)}
                    />
                  </HStack>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </Box>

      <BookModal isOpen={isOpen} onClose={handleModalClose} book={selectedBook} />
    </Container>
  );
};

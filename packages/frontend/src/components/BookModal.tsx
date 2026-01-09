import { useMutation } from '@apollo/client';
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  useToast,
} from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import { CREATE_BOOK, UPDATE_BOOK } from '../graphql/queries';

interface Book {
  id: number;
  name: string;
  description: string;
}

interface BookModalProps {
  isOpen: boolean;
  onClose: () => void;
  book: Book | null;
}

export const BookModal = ({ isOpen, onClose, book }: BookModalProps) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const toast = useToast();

  const [createBook, { loading: creating }] = useMutation(CREATE_BOOK, {
    onCompleted: () => {
      toast({
        title: 'Book created',
        status: 'success',
        duration: 3000,
      });
      handleClose();
    },
    onError: (error) => {
      toast({
        title: 'Error creating book',
        description: error.message,
        status: 'error',
        duration: 3000,
      });
    },
  });

  const [updateBook, { loading: updating }] = useMutation(UPDATE_BOOK, {
    onCompleted: () => {
      toast({
        title: 'Book updated',
        status: 'success',
        duration: 3000,
      });
      handleClose();
    },
    onError: (error) => {
      toast({
        title: 'Error updating book',
        description: error.message,
        status: 'error',
        duration: 3000,
      });
    },
  });

  useEffect(() => {
    if (book) {
      setName(book.name);
      setDescription(book.description);
    } else {
      setName('');
      setDescription('');
    }
  }, [book]);

  const handleClose = () => {
    setName('');
    setDescription('');
    onClose();
  };

  const handleSubmit = async () => {
    if (book) {
      await updateBook({
        variables: {
          updateBookInput: {
            id: book.id,
            name,
            description,
          },
        },
      });
    } else {
      await createBook({
        variables: {
          createBookInput: {
            name,
            description,
          },
        },
      });
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>{book ? 'Edit Book' : 'Create Book'}</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <FormControl mb={4}>
            <FormLabel>Name</FormLabel>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </FormControl>
          <FormControl>
            <FormLabel>Description</FormLabel>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />
          </FormControl>
        </ModalBody>
        <ModalFooter>
          <Button variant="ghost" mr={3} onClick={handleClose}>
            Cancel
          </Button>
          <Button
            colorScheme="blue"
            onClick={handleSubmit}
            isLoading={creating || updating}
            isDisabled={!name || !description}
          >
            {book ? 'Update' : 'Create'}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

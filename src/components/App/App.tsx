import Section from "../Section/Section";
import Container from "../Container/Container";
import Form from "../Form/Form";
import { useEffect, useState } from "react";
import type { Photo } from "../../types/photo";
import usePagination from "../../hooks/usePagination";
import PaginationControlled from "../PaginationControlled/PaginationControlled";
import { Toaster } from "react-hot-toast";
import Loader from "../Loader/Loader";
import Text from "../Text/Text";
import PhotosGallery from "../PhotosGallery/PhotosGallery";
import Modal from "../Modal/Modal";
import placeholderImage from '../../assets/placeholder-image.jpg'
import { usePhotos } from "../../hooks/usePhotos";


export default function App() {
  const [query, setQuery] = useState('');
  const { pagination, setTotalItems, getPage, reset } = usePagination(15);
  const [modalData, setModalData] = useState<null | Photo>(null);


  const { data, isLoading, isError, isFetching } = usePhotos(query, pagination.currentPage);

  useEffect(() => {
    if (!data || isError) return;

    if (pagination.totalItems !== data.total_results) {
      setTotalItems(data.total_results);
    }
  }, [data, data?.total_results, pagination.totalItems, setTotalItems, isError]);


  const onSubmit = (query: string) => {
    reset();
    setQuery(query);
  };

  const onModalOpen = (photo: Photo) => {
    setModalData(photo)
  }

  const onModalClose = () => {
    setModalData(null)
  }

  return (
    <>
      <Section>
        <Container>
          <Form onSubmit={onSubmit} />

          {query && data && data.photos.length > 0 && (
            <PhotosGallery photos={data.photos} onSelect={onModalOpen} />
          )}

          {modalData && <Modal onClose={onModalClose}>
            <img src={modalData?.src.original ? modalData?.src.original : placeholderImage} alt={modalData?.alt ? modalData.alt : "Photo not available"} loading="lazy" />
          </Modal>}

          {!isLoading && !isError && data?.photos.length === 0 && query && (
            <Text>No photos found for your request.</Text>
          )}
          {isError && <Text>There was an error, please try again...</Text>}
          {(isLoading || isFetching) && <Loader />}
          <Toaster />

          {query && !isError && data && data.photos.length > 0 && (
            <PaginationControlled
              pagination={pagination}
              onPageChange={getPage}
            />
          )}
        </Container>
      </Section>
    </>
  );
}

import { Component } from 'react';
import { Oval } from 'react-loader-spinner';
import Searchbar from './components/Searchbar';
import ImageGallery from './components/ImageGallery';
import ImageGalleryItem from './components/ImageGalleryItem';
import Button from './components/Button';
import Loader from './components/Loader';
import Modal from './components/Modal';
import './components/styles.css';

const API_KEY = '56758608-f40405449ae8fb1261c1d90a8';

export default class App extends Component {
  state = {
    searchQuery: '',
    images: [],
    page: 1,
    isLoading: false,
    showModal: false,
    largeImageURL: '',
    totalHits: 0,
  };

  componentDidUpdate(prevProps, prevState) {
    const prevQuery = prevState.searchQuery;
    const nextQuery = this.state.searchQuery;
    const prevPage = prevState.page;
    const nextPage = this.state.page;

    if (prevQuery !== nextQuery || prevPage !== nextPage) {
      this.fetchImages();
    }
  }

  fetchImages = async () => {
    const { searchQuery, page } = this.state;
    this.setState({ isLoading: true });

    try {
      const response = await fetch(
        `https://pixabay.com/api/?q=${searchQuery}&page=${page}&key=${API_KEY}&image_type=photo&orientation=horizontal&per_page=12`
      );
      const data = await response.json();

      if (data.hits.length === 0) {
        alert('Нічого не знайдено. Спробуй інший запит.');
        return;
      }

      this.setState((prevState) => ({
        images: page === 1 ? data.hits : [...prevState.images, ...data.hits],
        totalHits: data.totalHits,
      }));
    } catch (error) {
      console.error('Помилка:', error);
      alert('Щось пішло не так. Спробуй пізніше.');
    } finally {
      this.setState({ isLoading: false });
    }
  };

  handleSubmit = (query) => {
    if (query.trim() === '') return;
    
    this.setState({
      searchQuery: query.trim(),
      images: [],
      page: 1,
      totalHits: 0,
    });
  };

  loadMore = () => {
    this.setState((prev) => ({ page: prev.page + 1 }));
  };

  openModal = (url) => {
    this.setState({ largeImageURL: url, showModal: true });
  };

  closeModal = () => {
    this.setState({ showModal: false, largeImageURL: '' });
  };

  render() {
    const { images, isLoading, showModal, largeImageURL, totalHits } = this.state;

    return (
      <div className="App">
        <Searchbar onSubmit={this.handleSubmit} />

        {images.length > 0 && (
          <ImageGallery images={images} onImageClick={this.openModal} />
        )}

        {isLoading && <Loader />}

        {images.length > 0 && !isLoading && images.length < totalHits && (
          <Button onClick={this.loadMore} />
        )}

        {showModal && (
          <Modal largeImageURL={largeImageURL} onClose={this.closeModal} />
        )}
      </div>
    );
  }
}
import { Component } from 'react';

export default class ImageGalleryItem extends Component {
  handleClick = () => {
    this.props.onClick(this.props.image.largeImageURL);
  };

  render() {
    const { webformatURL, tags } = this.props.image;

    return (
      <li className="gallery-item" onClick={this.handleClick}>
        <img 
          src={webformatURL} 
          alt={tags || 'image'} 
          className="gallery-image"
        />
      </li>
    );
  }
}
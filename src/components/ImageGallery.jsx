import React from 'react';

const ImageGallery = ({ images }) => {
  return (
    <div className="image-gallery">
      {images.length > 0 ? (
        images.map((image, index) => (
          <div className="image-container" key={index}>
            <img src={image} alt={`Dog ${index + 1}`} />
          </div>
        ))
      ) : (
        <p>No images to display. Please select a breed and number of images.</p>
      )}
    </div>
  );
};

export default ImageGallery;

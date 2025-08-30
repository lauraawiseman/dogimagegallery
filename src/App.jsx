// Name: Laura Wiseman
// Cohort: SD 12
// Date: November 30, 2024

import React, { useState } from 'react';
import BreedSelector from './components/BreedSelector';
import ImageGallery from './components/ImageGallery';
import { SiDatadog } from 'react-icons/si';

function App() {
  const [selectedBreed, setSelectedBreed] = useState(''); // for selected breed
  const [imageCount, setImageCount] = useState(1); // for number of images
  const [fetchedImages, setFetchedImages] = useState([]); // for fetched images
  const handleBreedChange = (breed) => {
    setSelectedBreed(breed);
  };

  const handleImageCountChange = (count) => {
    setImageCount(count);
  };

  const fetchImages = async () => {
    if (selectedBreed && imageCount > 0) {
      try {
        const response = await fetch(
          `https://dog.ceo/api/breed/${selectedBreed}/images/random/${imageCount}`
        );
        const data = await response.json();
        setFetchedImages(data.message);
      } catch (error) {
        console.error('Error fetching images', error);
      }
    }
  };

  return (
    <div className="App">
      <h1>
        {' '}
        <SiDatadog /> <br />
        Dog Image Gallery
      </h1>
      <BreedSelector
        onBreedChange={handleBreedChange} // update selected breed
        onImageCountChange={handleImageCountChange} // update number of image
        onSubmit={fetchImages} // fetch images when form is submitted
      />
      <ImageGallery images={fetchedImages} />
    </div>
  );
}

export default App;

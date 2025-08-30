import React, { useState, useEffect } from 'react';
import { FaDog } from 'react-icons/fa';

const BreedSelector = ({ onBreedChange, onImageCountChange, onSubmit }) => {
  const [breeds, setBreeds] = useState([]); // list of dog breeds
  const [selectedBreed, setSelectedBreed] = useState(''); // current breed
  const [imageCount, setImageCount] = useState(1); // number of images

  // fetch list of breeds from the dog ceo api
  useEffect(() => {
    const fetchBreeds = async () => {
      try {
        const response = await fetch('https://dog.ceo/api/breeds/list/all');
        const data = await response.json();

        const breedList = Object.keys(data.message); // extract breed names
        const filteredBreedList = breedList.filter(
          (breed) => typeof breed === 'string'
        );
        setBreeds(filteredBreedList); // update local state
      } catch (error) {
        console.error('Error fetching breeds:', error);
      }
    };
    fetchBreeds();
  }, []);

  const handleBreedSelection = (e) => {
    const breed = e.target.value;
    setSelectedBreed(breed); // update local state
    onBreedChange(breed);
  };

  const handleImageCountChange = (e) => {
    const count = parseInt(e.target.value, 10); // ensure its a number
    setImageCount(count); // update local state
    onImageCountChange(count); // notify parent component
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    onSubmit(); // trigger image fetch in the parent component
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="breed">
        <FaDog style={{ position: 'relative', top: '2px' }} size="1em" />
        Select Breed:
      </label>
      <select id="breed" value={selectedBreed} onChange={handleBreedSelection}>
        <option value="" disabled>
          Choose a breed
        </option>
        {breeds.map((breed) => (
          <option key={breed} value={breed}>
            {breed}
          </option>
        ))}
      </select>

      <label htmlFor="count"> Number of Images (1-100):</label>
      <input
        type="number"
        id="count"
        min="1"
        max="100"
        value={imageCount}
        onChange={handleImageCountChange}
      />
      <button type="submit">Fetch Images</button>
    </form>
  );
};

export default BreedSelector;

import React from 'react';

const ShortenedText = ({ title, maxLength = 10 }) => {
  if (title.length > maxLength) {
    return `${title.substring(0, maxLength)}...`;
  }
  return title;
};

export default ShortenedText;
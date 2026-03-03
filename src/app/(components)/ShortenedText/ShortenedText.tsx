import React from 'react';

interface ShortenedTextProps{
  title: string;
}

const ShortenedText: React.FC<ShortenedTextProps> = ({ title, maxLength = 10 }) => {
  if (title.length > maxLength) {
    return `${title.substring(0, maxLength)}...`;
  }
  return title;
};

export default ShortenedText;
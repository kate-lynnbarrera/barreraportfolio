
import { PortableTextComponents } from '@portabletext/react';
import PortableTextQuote from './portable-text-quote';
import PortableTextImage from './portable-text-image';
import PortableTextGallery from './portable-text-gallery';

export const portableTextComponents: PortableTextComponents = {
  types: {
    postImageBlock: (data) => (
      <PortableTextImage data={data.value} />
    ),

    postQuoteBlock: (data) => (
      <PortableTextQuote data={data.value} />
    ),

    postGalleryBlock: (data) => (
      <PortableTextGallery data={data.value} />
    ),
  },

  block: {
    h2: ({ value }) => (
      <h2 id={`${value._key}`}>
        {value.children[0].text}
      </h2>
    ),

    h3: ({ value }) => (
      <h3 id={`${value._key}`}>
        {value.children[0].text}
      </h3>
    ),

    h4: ({ value }) => (
      <h4 id={`${value._key}`}>
        {value.children[0].text}
      </h4>
    ),
  },
}

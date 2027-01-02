
import Image from '@/components/shared/site-image'

export default function PortableTextGallery({ data }: {
  data: {
    images: {
      url: string
      alt: string
    }[]
  }
}) {
  return (
    <div className='my-12 grid grid-cols-2 gap-4 md:gap-6 max-w-3xl mx-auto'>
      {data.images.map((image, index) => (
        <div key={`${image.url}-${index}`}>
          <Image
            src={image.url}
            width={800}
            height={800}
            alt={image.alt}
            className='w-full h-auto object-contain rounded-xl'
          />
        </div>
      ))}
    </div>
  )
}
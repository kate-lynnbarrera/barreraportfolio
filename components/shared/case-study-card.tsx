
import Link from 'next/link'
import Image from '@/components/shared/site-image'
import { CaseStudy } from '@/types/documents/case-study'
import { FiArrowUpRight } from 'react-icons/fi'

interface CaseStudyCardProps {
  caseStudy: CaseStudy
  imagePosition?: string
  imageFit?: 'cover' | 'contain' | 'fill'
  imageScale?: number
}

export default function CaseStudyCard({
  caseStudy,
  imagePosition = 'center',
  imageFit = 'cover',
  imageScale = 1
}: CaseStudyCardProps) {

  const { title, slug, image } = caseStudy

  return (
    <article
      className='w-full h-full relative rounded-lg cursor-pointer overflow-hidden group'
    >
      <Link href={`/projects/${slug}`}>
        <Image
          src={image}
          width={580}
          height={800}
          sizes="(max-width: 640px) 320px, (max-width: 1600px) 584px"
          alt={title}
          style={{
            objectPosition: imagePosition,
            objectFit: imageFit,
            transform: `scale(${imageScale})`,
            transformOrigin: 'right center'
          }}
          className='w-full h-full transition md:group-hover:scale-[1.02]'
        />

        <div className='p-[1rem] absolute bottom-0 left-0 right-0 transition-all md:group-hover:p-[2rem]'>
          <div className='flex items-center justify-between py-2 md:py-3 px-4 md:px-5 text-base md:text-lg tracking-tight cursor-pointer group rounded-md bg-[#f6f6f2] text-black'>
            {title}
            <FiArrowUpRight
              size={20}
              className='ml-8 md:ml-12 transition group-hover:rotate-45 text-black'
            />
          </div>
        </div>
      </Link>
    </article>
  )
}
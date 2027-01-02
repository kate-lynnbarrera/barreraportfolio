import Image from '@/components/shared/site-image'
import Button from '@/components/shared/button'
import Container from '@/components/global/container'

export default function HomeHero({ ...props }: {
  heading: string
  paragraph: string
  image: string
  imageAlt: string
  btnText: string
  btnDestination: string
}) {

  const { heading, paragraph, image, imageAlt, btnText, btnDestination } = props

  return (
    <section className='pt-8 md:pt-24'>
      <Container>
        <div className='flex flex-col-reverse md:flex-row justify-between'>
          <div className='flex flex-col items-start'>
            <h1 className='w-full max-w-[60rem] -ml-1 md:-ml-2 text-[14vw] lg:text-[10vw] font-light tracking-tighter leading-none'>
              {heading}
            </h1>
            <p className='max-w-lg mt-6 md:mt-8 mb-8 md:mb-12 text-base md:text-xl font-light tracking-tight'>
              {paragraph}
            </p>
            <Button
              href={btnDestination}
              variant="default"
              size="default"
              color="#B23636"
            >
              {btnText}
            </Button>
          </div>
          <div>
            <Image 
              src={image}
              width={400}
              height={560}
              sizes="(max-width: 640px) 150px, 320px"
              alt={imageAlt}
              className='w-32 md:w-64 lg:w-80 mb-10 md:mb-0 mt-0 md:mr-12 object-contain'
            />
          </div>
        </div>
      </Container>
    </section>
  )
}
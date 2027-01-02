import Image from '@/components/shared/site-image'
import Container from '@/components/global/container'
import { CaseStudy } from '@/types/documents/case-study'

export default function CaseStudyIllustrations({ caseStudy }: {
  caseStudy: CaseStudy
}) {
  const illustrations = caseStudy.illustrations ?? []

  return (
    <section className='mt-4 mb-16 md:mt-8 md:mb-32'>
      <Container>
        <div className='flex flex-col gap-15 md:gap-24'>
          {illustrations.map((illustration) => (
            <article key={illustration.url} className='w-full'>
              <div className='max-w-5xl mx-auto'>
                <Image
                  src={illustration.url}
                  width={illustration.width}
                  height={illustration.height}
                  alt={illustration.alt}
                  className='w-full h-auto object-contain rounded-xl'
                />
              </div>
                <div className='max-w-5xl mx-auto mt-6'>
                <h2 className='text-2xl md:text-3xl font-light'>
                    {illustration.title}
                </h2>

                <p className='mt-3 leading-7'>
                    {illustration.description}
                </p>
                </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
import Tag from '@/components/shared/tag'
import Button from '@/components/shared/button'
import Container from '@/components/global/container'
import { CaseStudy } from '@/types/documents/case-study'

export default function CaseStudyHeader({ caseStudy }: {
  caseStudy: CaseStudy
}) {

  const { title, shortDescription: description, url, slug } = caseStudy

  return (
    <header className='mt-20 mb-20 -ml-1'>
      <Container>
        <div className='flex flex-col md:flex-row items-start md:items-end justify-between w-full'>
          <div className='flex-col items-start'>
            <Tag text="Project" />
            <h1 className='mt-8 text-4xl md:text-7xl font-light'>
              {title}
            </h1>
            <p className='md:max-w-md mt-6 leading-7 whitespace-pre-line'>
              {description}
            </p>
          </div>
            {url && (
              <Button
                href={slug === 'select-illustrations' ? '/' : url}
                variant="outline"
                size="large"
              >
                {slug === 'select-illustrations'
                  ? 'Return Home'
                  : slug === 'make-you-understand-me'
                    ? 'Watch on YouTube'
                    : 'View Project'}
              </Button>
            )}
        </div>
      </Container>
    </header>
  )
}
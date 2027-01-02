
import { CaseStudy } from '@/types/documents/case-study'
import Container from '@/components/global/container'
import CaseStudyCard from '@/components/shared/case-study-card'

export default function CaseStudyArchive({ caseStudies }: {
  caseStudies: CaseStudy[]
}) {
  return (
    <section className='mt-10 mb-6 md:my-16'>
      <Container>
        <ul className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {caseStudies.map(caseStudy => {
            const isKDD = caseStudy.title.toLowerCase().includes("krak");

            let imagePosition = 'center';

            if (isKDD) {
              imagePosition = '100% center';
            }

            if (caseStudy.title === "Select Illustrations") {
              imagePosition = 'right center';
            }

            return (
              <li key={caseStudy._id}>
                <CaseStudyCard
                  caseStudy={caseStudy}
                  imagePosition={imagePosition}
                  imageScale={isKDD ? 1.15 : 1}
                />
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  )
}
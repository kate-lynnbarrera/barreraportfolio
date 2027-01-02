import CaseStudyHeader from './case-study-header'
import CaseStudyOverview from './case-study-overview'
import { type CaseStudy } from '@/types/documents/case-study'
import CaseStudyImageGallery from './case-study-image-gallery'
import CaseStudyIllustrations from './case-study-illustrations'

export default function CaseStudy({ caseStudy }: {
  caseStudy: CaseStudy
}) {
  const isIllustrationsProject = caseStudy.slug === 'select-illustrations'

  return (
    <>
      <CaseStudyHeader caseStudy={caseStudy} />

      {isIllustrationsProject ? (
        <CaseStudyIllustrations caseStudy={caseStudy} />
      ) : (
        <>
          <CaseStudyOverview caseStudy={caseStudy} />

          {caseStudy.imageGallery.length > 0 && (
            <CaseStudyImageGallery caseStudy={caseStudy} />
          )}
        </>
      )}
    </>
  )
}
import type { BiodataSection } from '../types'
import { BiodataFieldRows, BiodataHeader } from './BiodataFields'
import { BiodataPage, type BiodataTemplateProps } from './BiodataPage'

function FieldRows({ section }: { section: BiodataSection }) {
  return (
    <BiodataFieldRows
      colonClass="mr-2 text-[#3d6ea8]"
      labelClass="m-0 text-[13px] leading-[1.35] text-[#3d6ea8]"
      listClass="flex flex-col gap-[6px]"
      rowClass="grid grid-cols-[132px_1fr] gap-2"
      section={section}
      valueClass="m-0 text-[13.5px] leading-[1.35] text-[#1f2430]"
    />
  )
}

function SectionBlock({
  section,
  photo,
}: {
  section: BiodataSection
  photo?: string
}) {
  return (
    <section>
      <h2 className="mt-0 mb-3 border-b border-[#8fb4d8] pb-1 text-[16px] font-bold tracking-[0.08em] text-[#2f5f9a] uppercase">
        {section.title}
      </h2>
      {photo ? (
        <div className="grid grid-cols-[1fr_132px] gap-5">
          <FieldRows section={section} />
          <img
            alt=""
            className="h-[168px] w-[132px] object-cover object-[center_18%]"
            src={photo}
          />
        </div>
      ) : (
        <FieldRows section={section} />
      )}
    </section>
  )
}

export function BiodataTemplateFloral({
  data,
  sheetId,
  interactive,
  onDecorationsChange,
}: BiodataTemplateProps) {
  const [firstSection, ...restSections] = data.sections

  return (
    <BiodataPage
      className="px-[68px] pt-[96px] pb-[84px] font-clean text-[#1f2430]"
      data={data}
      interactive={interactive}
      onDecorationsChange={onDecorationsChange}
      sheetId={sheetId}
    >
      <BiodataHeader
        image={data.headerImage}
        imageClass="h-[64px] w-[64px] object-contain"
        text={data.headerText}
        textClass="mt-0 mb-5 text-center text-[22px] font-bold tracking-[0.12em] text-[#2f5f9a]"
      />

      {firstSection ? (
        <div className="mb-8">
          <SectionBlock photo={data.photo} section={firstSection} />
        </div>
      ) : null}

      <div className="grid grid-cols-2 gap-x-8 gap-y-7">
        {restSections.map((section) => (
          <SectionBlock key={section.id} section={section} />
        ))}
      </div>
    </BiodataPage>
  )
}

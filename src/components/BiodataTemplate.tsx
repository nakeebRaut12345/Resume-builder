import type { BiodataSection } from '../types'
import { BiodataFieldRows, BiodataHeader } from './BiodataFields'
import { BiodataPage, type BiodataTemplateProps } from './BiodataPage'

function FieldRows({ section }: { section: BiodataSection }) {
  return (
    <BiodataFieldRows
      colonClass="mr-2 font-normal text-[#9a7048]"
      labelClass="m-0 text-[13px] leading-[1.35] text-[#9a7048]"
      listClass="flex flex-col gap-[7px]"
      rowClass="grid grid-cols-[168px_1fr] gap-3"
      section={section}
      valueClass="m-0 text-[13.5px] leading-[1.35] font-bold text-[#2c2118]"
    />
  )
}

export function BiodataTemplate({
  data,
  sheetId,
  interactive,
  onDecorationsChange,
}: BiodataTemplateProps) {
  const [firstSection, ...restSections] = data.sections

  return (
    <BiodataPage
      className="px-[52px] pt-[42px] pb-[46px] font-executive text-[#2c2118]"
      data={data}
      interactive={interactive}
      onDecorationsChange={onDecorationsChange}
      sheetId={sheetId}
    >
      <BiodataHeader
        emptyTextFallback={<div className="mb-3" />}
        image={data.headerImage}
        imageClass="h-[72px] w-[72px] object-contain"
        text={data.headerText}
        textClass="mt-0 mb-4 text-center text-[24px] font-bold tracking-[0.12em] text-[#8b1e1e]"
      />

      {firstSection ? (
        <section className="mb-5">
          <h2 className="mt-0 mb-2 border-b border-[#c4a06a] pb-1 text-[18px] font-bold text-[#8b1e1e]">
            {firstSection.title}
          </h2>
          <div className={data.photo ? 'grid grid-cols-[1fr_148px] gap-5' : ''}>
            <FieldRows section={firstSection} />
            {data.photo ? (
              <img
                alt=""
                className="h-[186px] w-[148px] border-[3px] border-[#8b5a2b] object-cover object-[center_18%]"
                src={data.photo}
              />
            ) : null}
          </div>
        </section>
      ) : null}

      {restSections.map((section) => (
        <section className="mb-5" key={section.id}>
          <h2 className="mt-0 mb-2 border-b border-[#c4a06a] pb-1 text-[18px] font-bold text-[#8b1e1e]">
            {section.title}
          </h2>
          <FieldRows section={section} />
        </section>
      ))}
    </BiodataPage>
  )
}

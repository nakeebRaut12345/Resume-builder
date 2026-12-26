import type { BiodataData, BiodataSection } from '../types'
import { BiodataPageBorder } from './BiodataPageBorder'

type Props = { data: BiodataData; sheetId?: string }

function FieldRows({ section }: { section: BiodataSection }) {
  const fields = section.fields.filter(
    (field) => field.label.trim() || field.value.trim(),
  )

  return (
    <div className="flex flex-col gap-[7px]">
      {fields.map((field) => (
        <div className="grid grid-cols-[168px_1fr] gap-3" key={field.id}>
          <p className="m-0 text-[13px] leading-[1.35] text-[#9a7048]">
            {field.label}
          </p>
          <p className="m-0 text-[13.5px] leading-[1.35] font-bold text-[#2c2118]">
            <span className="mr-2 font-normal text-[#9a7048]">:</span>
            {field.value}
          </p>
        </div>
      ))}
    </div>
  )
}

export function BiodataTemplate({ data, sheetId = 'resume-sheet' }: Props) {
  const [firstSection, ...restSections] = data.sections

  return (
    <article
      className="relative box-border h-[1123px] w-[794px] overflow-hidden px-[52px] pt-[42px] pb-[46px] font-executive text-[#2c2118] shadow-[0_18px_40px_rgba(31,36,48,0.16)]"
      id={sheetId}
      style={{ backgroundColor: data.pageColor || '#f6e6c4' }}
    >
      <BiodataPageBorder border={data.border || 'double'} />
      <div className="relative flex h-full flex-col">
        {data.headerImage ? (
          <div className="mb-2 flex justify-center">
            <img
              alt=""
              className="h-[72px] w-[72px] object-contain"
              src={data.headerImage}
            />
          </div>
        ) : null}
        {data.headerText.trim() ? (
          <p className="mt-0 mb-4 text-center text-[24px] font-bold tracking-[0.12em] text-[#8b1e1e]">
            {data.headerText}
          </p>
        ) : (
          <div className="mb-3" />
        )}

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
      </div>
    </article>
  )
}

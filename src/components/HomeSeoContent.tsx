import type { MouseEvent } from 'react'
import { BIODATA_HOME_PATH, faqItems, HOME_PATH } from '../config/site'

function handleInternalClick(
  event: MouseEvent<HTMLAnchorElement>,
  action: () => void,
) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.altKey ||
    event.ctrlKey ||
    event.shiftKey
  ) {
    return
  }
  event.preventDefault()
  action()
}

export function HomeSeoContent({
  category,
  onCategoryChange,
}: {
  category: 'resume' | 'biodata'
  onCategoryChange: (category: 'resume' | 'biodata') => void
}) {
  return (
    <section className="mx-auto mt-12 max-w-[980px]">
      <div className="rounded-[28px] border border-[#e5e7eb] bg-white px-6 py-7 sm:px-8">
        <h2 className="mt-0 mb-3 text-[28px] font-bold text-[#1f2430]">
          {category === 'biodata'
            ? 'Make a free biodata online'
            : 'Build a free resume and download a PDF'}
        </h2>
        <p className="mt-0 mb-4 text-[15px] leading-relaxed text-[#4b5563]">
          {category === 'biodata'
            ? 'This free biodata builder helps you prepare a marriage biodata for matrimony. Choose a classic or floral layout, add personal, family, and contact details, then download an A4 PDF. You can also switch to the free resume builder from the same site.'
            : 'This free resume builder lets you preview a template, edit your details, and download a PDF. There is no login, and your personal data stays with you. You can also use the free biodata builder on the same site.'}
        </p>
        <ol className="mt-0 mb-0 grid gap-3 pl-5 text-[15px] leading-relaxed text-[#4b5563]">
          <li>Choose a resume or marriage biodata template.</li>
          <li>Edit the details in the form and check the live preview.</li>
          <li>Download a free A4 PDF when you are ready.</li>
        </ol>
      </div>

      <div className="mt-6 rounded-[28px] border border-[#e5e7eb] bg-white px-6 py-7 sm:px-8">
        <h2 className="mt-0 mb-4 text-[28px] font-bold text-[#1f2430]">
          Frequently asked questions
        </h2>
        <div className="grid gap-4">
          {faqItems.map((item) => (
            <article key={item.question}>
              <h3 className="mt-0 mb-1 text-[17px] font-semibold text-[#1f2430]">
                {item.question}
              </h3>
              <p className="m-0 text-[15px] leading-relaxed text-[#4b5563]">
                {item.answer}
              </p>
            </article>
          ))}
        </div>
      </div>

      <footer className="mt-6 rounded-[28px] border border-[#e5e7eb] bg-white px-6 py-6 text-sm text-[#4b5563] sm:px-8">
        <p className="mt-0 mb-3">
          Resume & Biodata Builder is a free resume builder and free biodata
          builder for creating a resume or marriage biodata and downloading a
          PDF.
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-4">
          <a
            href={HOME_PATH}
            className="font-semibold text-[#1f2430]"
            onClick={(event) =>
              handleInternalClick(event, () => onCategoryChange('resume'))
            }
          >
            Resume templates
          </a>
          <a
            href={BIODATA_HOME_PATH}
            className="font-semibold text-[#1f2430]"
            onClick={(event) =>
              handleInternalClick(event, () => onCategoryChange('biodata'))
            }
          >
            Marriage biodata templates
          </a>
        </nav>
      </footer>
    </section>
  )
}

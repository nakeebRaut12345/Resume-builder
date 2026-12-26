import { useState } from 'react'
import { biodataTemplateTheme } from '../data/biodataTheme'
import {
  createBiodataField,
  createBiodataSection,
} from '../data/defaultBiodata'
import type {
  BiodataBorder,
  BiodataData,
  BiodataField,
  BiodataSection,
} from '../types'
import { BiodataDecorationEditor } from './BiodataDecorationEditor'
import {
  cardClass,
  colorInputClass,
  colorPickClass,
  fieldClass,
  ghostButtonClass,
  inputClass,
  readImageFile,
} from './editorStyles'
import { EditorSection, RemoveIconButton } from './editorUi'

type BiodataEditorProps = {
  data: BiodataData
  onChange: (next: BiodataData) => void
}

const addButtonClass =
  'glass-btn-primary cursor-pointer rounded-full px-2.5 py-1 text-[12px] font-semibold text-white'

const borderOptions: Array<{ id: BiodataBorder; label: string }> = [
  { id: 'none', label: 'None' },
  { id: 'single', label: 'Single' },
  { id: 'double', label: 'Double' },
  { id: 'thick', label: 'Thick' },
]

function BorderPreview({
  border,
  pageColor,
  borderColor,
}: {
  border: BiodataBorder
  pageColor: string
  borderColor: string
}) {
  return (
    <span
      className="relative block h-10 w-full rounded-md"
      style={{ backgroundColor: pageColor }}
    >
      {border === 'single' ? (
        <span
          className="absolute inset-[5px] border-2"
          style={{ borderColor }}
        />
      ) : null}
      {border === 'double' ? (
        <>
          <span
            className="absolute inset-[4px] border-2"
            style={{ borderColor }}
          />
          <span
            className="absolute inset-[8px] border"
            style={{ borderColor }}
          />
        </>
      ) : null}
      {border === 'thick' ? (
        <span
          className="absolute inset-[5px] border-[3px]"
          style={{ borderColor }}
        />
      ) : null}
    </span>
  )
}

export function BiodataEditor({ data, onChange }: BiodataEditorProps) {
  const [pageOpen, setPageOpen] = useState(true)
  const [imagesOpen, setImagesOpen] = useState(true)
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({})
  const theme = biodataTemplateTheme[data.template]

  const setSection = (id: string, patch: Partial<BiodataSection>) => {
    onChange({
      ...data,
      sections: data.sections.map((section) =>
        section.id === id ? { ...section, ...patch } : section,
      ),
    })
  }

  const setField = (
    sectionId: string,
    fieldId: string,
    patch: Partial<BiodataField>,
  ) => {
    const section = data.sections.find((item) => item.id === sectionId)
    if (!section) return
    setSection(sectionId, {
      fields: section.fields.map((field) =>
        field.id === fieldId ? { ...field, ...patch } : field,
      ),
    })
  }

  return (
    <form
      className="flex flex-col gap-3 p-4"
      onSubmit={(event) => event.preventDefault()}
    >
      <EditorSection
        title="Page"
        open={pageOpen}
        onToggle={() => setPageOpen((open) => !open)}
      >
        <label className={colorPickClass}>
          Page color
          <input
            className={colorInputClass}
            type="color"
            value={data.pageColor || theme.pageColor}
            onChange={(event) =>
              onChange({ ...data, pageColor: event.target.value })
            }
          />
        </label>
        <p className="mt-3 mb-2 text-[13px] text-[#4b5563]">Border</p>
        <div className="grid grid-cols-2 gap-2">
          {borderOptions.map((option) => {
            const selected = (data.border || theme.border) === option.id
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={selected}
                className={`cursor-pointer rounded-2xl p-2 text-left ${
                  selected ? 'glass-btn-primary text-white' : 'glass-btn text-[#1f2430]'
                }`}
                onClick={() => onChange({ ...data, border: option.id })}
              >
                <BorderPreview
                  border={option.id}
                  pageColor={data.pageColor || theme.pageColor}
                  borderColor={theme.borderColor}
                />
                <span className="mt-1.5 block text-center text-[12px] font-semibold">
                  {option.label}
                </span>
              </button>
            )
          })}
        </div>
      </EditorSection>

      <EditorSection
        title="Images"
        open={imagesOpen}
        onToggle={() => setImagesOpen((open) => !open)}
      >
        <label className={fieldClass}>
          Header image
          <input
            className={inputClass}
            type="file"
            accept="image/*"
            onChange={(event) => {
              const file = event.target.files?.[0]
              if (!file) return
              readImageFile(file, (headerImage) =>
                onChange({ ...data, headerImage }),
              )
            }}
          />
        </label>
        {data.headerImage ? (
          <button
            type="button"
            className={`${ghostButtonClass} mb-3`}
            onClick={() => onChange({ ...data, headerImage: '' })}
          >
            Remove header image
          </button>
        ) : null}
        <label className={fieldClass}>
          Header text
          <input
            className={inputClass}
            value={data.headerText}
            onChange={(event) =>
              onChange({ ...data, headerText: event.target.value })
            }
          />
        </label>
        <label className={fieldClass}>
          Photo
          <input
            className={inputClass}
            type="file"
            accept="image/*"
            onChange={(event) => {
              const file = event.target.files?.[0]
              if (!file) return
              readImageFile(file, (photo) => onChange({ ...data, photo }))
            }}
          />
        </label>
        {data.photo ? (
          <button
            type="button"
            className={ghostButtonClass}
            onClick={() => onChange({ ...data, photo: '' })}
          >
            Remove photo
          </button>
        ) : null}
      </EditorSection>

      <BiodataDecorationEditor data={data} onChange={onChange} />

      {data.sections.map((section) => {
        const open = openSections[section.id] ?? true
        return (
          <EditorSection
            key={section.id}
            title={section.title || 'Section'}
            open={open}
            onToggle={() =>
              setOpenSections((current) => ({
                ...current,
                [section.id]: !open,
              }))
            }
            actions={
              <>
                <button
                  type="button"
                  className={addButtonClass}
                  onClick={() =>
                    setSection(section.id, {
                      fields: [...section.fields, createBiodataField()],
                    })
                  }
                >
                  Add
                </button>
                <RemoveIconButton
                  label="Remove section"
                  onClick={() =>
                    onChange({
                      ...data,
                      sections: data.sections.filter(
                        (item) => item.id !== section.id,
                      ),
                    })
                  }
                />
              </>
            }
          >
            <label className={fieldClass}>
              Section title
              <input
                className={inputClass}
                value={section.title}
                onChange={(event) =>
                  setSection(section.id, { title: event.target.value })
                }
              />
            </label>
            {section.fields.map((field) => (
              <div className={`${cardClass} relative`} key={field.id}>
                <RemoveIconButton
                  className="absolute top-2 right-2"
                  label="Remove key"
                  onClick={() =>
                    setSection(section.id, {
                      fields: section.fields.filter(
                        (item) => item.id !== field.id,
                      ),
                    })
                  }
                />
                <label className={fieldClass}>
                  Key
                  <input
                    className={inputClass}
                    value={field.label}
                    onChange={(event) =>
                      setField(section.id, field.id, {
                        label: event.target.value,
                      })
                    }
                  />
                </label>
                <label className={fieldClass}>
                  Value
                  <input
                    className={inputClass}
                    value={field.value}
                    onChange={(event) =>
                      setField(section.id, field.id, {
                        value: event.target.value,
                      })
                    }
                  />
                </label>
              </div>
            ))}
          </EditorSection>
        )
      })}

      <button
        type="button"
        className={addButtonClass}
        onClick={() =>
          onChange({
            ...data,
            sections: [...data.sections, createBiodataSection()],
          })
        }
      >
        Add section
      </button>
    </form>
  )
}

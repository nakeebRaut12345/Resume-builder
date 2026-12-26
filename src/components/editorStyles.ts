export const fieldClass =
  'mb-2.5 flex flex-col gap-1.5 text-[13px] text-[#4b5563]'
export const inputClass =
  'glass-input w-full rounded-2xl px-2.5 py-[9px] text-[#1f2430] outline-none'
export const colorPickClass =
  'mb-0 flex flex-row items-center justify-between gap-2 text-[13px] text-[#4b5563]'
export const colorInputClass =
  'glass-input h-8 w-[42px] cursor-pointer rounded-xl p-0.5'
export const cardClass = 'glass mb-3 rounded-[18px] p-3'
export const ghostButtonClass = 'cursor-pointer bg-transparent p-0 text-[#9b3d3d]'
export const removeIconClass =
  'glass-btn-primary inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-white'

export function readImageFile(file: File, onLoad: (value: string) => void) {
  const reader = new FileReader()
  reader.onload = () => {
    if (typeof reader.result === 'string') onLoad(reader.result)
  }
  reader.readAsDataURL(file)
}

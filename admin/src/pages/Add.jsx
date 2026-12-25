import { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import Icon from '../components/Icon'
import { post } from '../lib/api'
import { money } from '../lib/money'

const SIZES = ['S', 'M', 'L', 'XL', 'XXL']
const EMPTY = { name: '', description: '', price: '', category: 'Women', subCategory: 'Topwear', sizes: [], bestseller: false }

const ImageSlot = ({ index, file, preview, onPick }) => (
  <div className='relative'>
    <label htmlFor={`image${index + 1}`} className='group grid aspect-[4/5] place-items-center overflow-hidden rounded-lg border border-dashed border-[#a9a1a3] bg-mist transition-colors hover:border-ink has-focus-visible:outline-2'>
      {file ? <img src={preview} alt={`Photo ${index + 1}`} className='pop-in h-full w-full object-cover' /> : (
        <span className='flex flex-col items-center gap-2 px-2 text-center text-sm text-muted group-hover:text-ink'><Icon name='photo' size={26} />{index === 0 ? 'Main photo' : `Photo ${index + 1}`}</span>
      )}
      <input id={`image${index + 1}`} type='file' accept='image/*' className='sr-only' onChange={(e) => { if (e.target.files[0]) onPick(e.target.files[0]); e.target.value = '' }} />
    </label>
    {file && <button type='button' className='icon-btn absolute right-1 top-1 bg-white' aria-label={`Remove photo ${index + 1}`} onClick={() => onPick(null)}><Icon name='close' size={16} /></button>}
  </div>
)

const Add = ({ token }) => {
  const [images, setImages] = useState([null, null, null, null])
  const [form, setForm] = useState(EMPTY)
  const [busy, setBusy] = useState(false)
  const set = (key) => (event) => setForm({ ...form, [key]: event.target.value })

  const previews = useMemo(() => images.map((file) => file && URL.createObjectURL(file)), [images])
  useEffect(() => () => previews.forEach((url) => url && URL.revokeObjectURL(url)), [previews])
  const cover = previews.find(Boolean)

  const onsubmitHandler = async (event) => {
    event.preventDefault()
    if (!images.some(Boolean)) return toast.error('Upload at least one photo')
    if (!(Number(form.price) > 0)) return toast.error('Enter a price greater than 0')
    if (form.sizes.length === 0) return toast.error('Choose at least one size')

    setBusy(true)
    try {
      const body = new FormData()
      for (const [key, value] of Object.entries(form)) body.append(key, key === 'sizes' ? JSON.stringify(SIZES.filter((size) => value.includes(size))) : value)
      images.forEach((file, i) => file && body.append(`image${i + 1}`, file))
      await post('/api/product/add', body, token)
      toast.success(`${form.name} is in the shop`)
      setForm(EMPTY)
      setImages([null, null, null, null])
    } catch (error) {
      toast.error(error.message)
    }
    setBusy(false)
  }

  return (
    <form onSubmit={onsubmitHandler}>
      <h1 className='mb-6'>Add a product</h1>
      <div className='grid items-start gap-6 xl:grid-cols-[1fr_19rem]'>
        <div className='panel flex flex-col gap-7 p-5 sm:p-7'>
          <fieldset>
            <legend className='legend'>Photos</legend>
            <div className='grid grid-cols-2 gap-3 sm:grid-cols-4'>
              {images.map((file, i) => <ImageSlot key={i} index={i} file={file} preview={previews[i]} onPick={(picked) => setImages(images.map((old, j) => (i === j ? picked : old)))} />)}
            </div>
          </fieldset>
          <label className='field'><span>Name</span><input className='input' value={form.name} onChange={set('name')} type='text' required /></label>
          <label className='field'><span>Description</span><textarea className='input' rows={4} value={form.description} onChange={set('description')} required /></label>
          <div className='grid gap-5 sm:grid-cols-3'>
            <label className='field'><span>Department</span><select className='input' value={form.category} onChange={set('category')}><option>Women</option><option>Men</option><option>Kids</option></select></label>
            <label className='field'><span>Type</span><select className='input' value={form.subCategory} onChange={set('subCategory')}><option>Topwear</option><option>Bottomwear</option><option>Winterwear</option></select></label>
            <label className='field'><span>Price in dollars</span><input className='input' value={form.price} onChange={set('price')} type='number' min='1' step='0.01' required /></label>
          </div>
          <fieldset>
            <legend className='legend'>Sizes</legend>
            <div className='flex flex-wrap gap-2'>
              {SIZES.map((size) => (
                <button key={size} type='button' className='chip min-w-14 font-semibold' aria-pressed={form.sizes.includes(size)} onClick={() => setForm({ ...form, sizes: form.sizes.includes(size) ? form.sizes.filter((item) => item !== size) : [...form.sizes, size] })}>{size}</button>
              ))}
            </div>
          </fieldset>
          <label className='flex min-h-11 cursor-pointer items-center gap-3'><input type='checkbox' className='h-5 w-5 accent-ink' checked={form.bestseller} onChange={(e) => setForm({ ...form, bestseller: e.target.checked })} />Show under best sellers</label>
          <button type='submit' disabled={busy} className='btn btn-dark self-start'>{busy ? 'Uploading…' : 'Add to the shop'}</button>
        </div>

        <aside className='panel sticky top-10 hidden p-5 xl:block' aria-label='Preview'>
          <h2 className='mb-4 font-semibold'>How shoppers will see it</h2>
          <div className='grid aspect-[4/5] place-items-center overflow-hidden rounded-lg bg-mist text-muted'>{cover ? <img src={cover} alt='' className='h-full w-full object-cover' /> : <Icon name='photo' size={34} />}</div>
          <div className='mt-3 flex justify-between gap-4'><span className='min-w-0 break-words'>{form.name || 'Product name'}</span><span className='font-semibold'>{money(form.price || 0)}</span></div>
        </aside>
      </div>
    </form>
  )
}

export default Add

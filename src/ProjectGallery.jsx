import {useRef, useState} from 'react'
import {ChevronLeft, ChevronRight, Images, X, ZoomIn, ZoomOut} from 'lucide-react'
import './gallery.css'

const galleries = {
  ResilienceLab: [
    ['lab','Service map and latency comparison from archived lab tests'],
    ['faults','Failure experiments with expected and observed release decisions'],
    ['objectives','Availability and remaining error budget for a selected workload'],
    ['rollback','Recovery times and Kubernetes rollback verification']
  ],
  Lunelle: [
    ['shop','Lunelle storefront with product discovery and skin matching'],
    ['catalog','Catalogue filters, sorting and product availability'],
    ['product','Dry Skin Moisturiser with size options and a bag control']
  ],
  CrimeAlert: [
    ['cases','Atlas demo showing case priorities and recent updates across fictional reports'],
    ['citizen','Citizen demo showing the status of three sample reports'],
    ['officer','Officer demo showing assigned cases by status and priority']
  ]
}

export default function ProjectGallery({title}) {
  const slides = galleries[title]
  const dialog = useRef(null)
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const [zoom, setZoom] = useState(false)
  const [file, caption] = slides[index]
  const cover = '/gallery/' + slides[0][0]
  function move(step) {
    setZoom(false)
    setIndex(i => (i + step + slides.length) % slides.length)
  }
  function keys(event) {
    if (zoom) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      move(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }
  return <div className="project-shots" lang="en">
    <button type="button" className="shot-cover" aria-haspopup="dialog"
      aria-label={'View '+slides.length+' screenshots of '+title}
      onClick={()=>{setIndex(0); setZoom(false); setOpen(true); dialog.current.showModal()}}>
      <img width="1440" height="900" loading="lazy" decoding="async" alt={slides[0][1]}
        src={cover+'-sm.webp'} srcSet={cover+'-sm.webp 720w, '+cover+'.webp 1440w'}
        sizes="(max-width: 870px) 94vw, (max-width: 1250px) 46vw, 560px"/>
      <span><Images size={16}/> View {slides.length} screenshots</span>
    </button>
    <dialog onClose={()=>setOpen(false)} ref={dialog} aria-label={title+' screenshots'} onKeyDown={keys}
      onClick={event=>{if(event.target===dialog.current) dialog.current.close()}}>
      <div className="shot-panel">
        <header><strong>{title}</strong>
          <button type="button" aria-label={zoom?'Fit image':'Zoom in'} onClick={()=>setZoom(!zoom)}>
            {zoom?<ZoomOut/>:<ZoomIn/>}
          </button>
          <button type="button" aria-label="Close gallery" onClick={()=>dialog.current.close()}><X/></button>
        </header>
        <div className={'shot-stage'+(zoom?' enlarged':'')} key={file+zoom} tabIndex={zoom?0:undefined}>
          {open && <img width="1440" height="900" alt={caption} src={'/gallery/'+file+'.webp'}/>}
        </div>
        <div className="shot-controls">
          <button type="button" aria-label="Previous screenshot" onClick={()=>move(-1)}><ChevronLeft/></button>
          <div aria-live="polite" aria-atomic="true"><b>{index+1} / {slides.length}</b> {caption}</div>
          <button type="button" aria-label="Next screenshot" onClick={()=>move(1)}><ChevronRight/></button>
        </div>
      </div>
    </dialog>
  </div>
}

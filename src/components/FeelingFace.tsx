import { useMemo } from 'react'
import { FACES, type FaceName } from '../data/faces'
import { drawFace } from '../utils/drawFace'

interface FeelingFaceProps {
  name: FaceName
  size?: 'large' | 'small'
}

// The label never names the feeling, as that would give the answer away.
export default function FeelingFace({ name, size = 'large' }: FeelingFaceProps) {
  // SVG markup is generated only from our own constant face data, never from user input.
  const svg = useMemo(() => drawFace(FACES[name]), [name])
  return (
    <div
      className={`feeling-face feeling-face--${size}`}
      role="img"
      aria-label="A cartoon boy's face. Look closely at his eyebrows, eyes and mouth."
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}

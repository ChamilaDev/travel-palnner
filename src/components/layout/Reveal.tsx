import * as React from 'react'
import { motion } from 'motion/react'
import { inView, reveal } from '@/lib/motion'

type RevealProps = React.ComponentProps<typeof motion.section>

/** A section that rises 30px into place the first time it scrolls into view. */
export function Reveal(props: RevealProps) {
  return <motion.section variants={reveal} initial="hidden" whileInView="show" viewport={inView} {...props} />
}

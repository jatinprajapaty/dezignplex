import { GALLERY_ROW_1, GALLERY_ROW_2 } from '../data/content';
import { Marquee, Reveal } from './ui';

/** Two image rows drifting in opposite directions (~60px/s on the live site), edges faded with a mask. */
export default function Gallery() {
  return (
    <Reveal as="section" className="gallery" aria-label="Recent design work" y={40}>
      <Marquee speed={60} gap={20} fade>
        {GALLERY_ROW_1.map((src) => <img key={src} className="gallery__img" src={src} alt="" loading="eager" width={372} height={227} />)}
      </Marquee>
      <Marquee speed={60} gap={20} reverse fade>
        {GALLERY_ROW_2.map((src) => <img key={src} className="gallery__img" src={src} alt="" loading="lazy" width={372} height={227} />)}
      </Marquee>
    </Reveal>
  );
}

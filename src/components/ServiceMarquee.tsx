import { asset } from '../data/asset';
import { CHIPS_ROW_1, CHIPS_ROW_2 } from '../data/content';
import { Marquee } from './ui';

const Chip = ({ t, i }: { t: string; i: string }) => (
  <span className="chip"><img src={asset(`icons/${i}.png`)} alt="" width={20} height={20} />{t}</span>
);

/** Two rows of service chips scrolling in opposite directions. */
export default function ServiceMarquee() {
  return (
    <div className="chips" aria-label="More services">
      <Marquee speed={40} gap={16} repeat={3} fade>
        {CHIPS_ROW_1.map((c) => <Chip key={c.t} {...c} />)}
      </Marquee>
      <Marquee speed={40} gap={16} repeat={2} reverse fade>
        {CHIPS_ROW_2.map((c) => <Chip key={c.t} {...c} />)}
      </Marquee>
    </div>
  );
}

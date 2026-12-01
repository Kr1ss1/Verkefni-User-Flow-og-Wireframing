import { useNavigate } from 'react-router-dom';
import Button from './Button';

interface HeroSectionProps {
  title: string;
  image: string;
  ctaText: string;
  ctaLink: string;
}

export default function HeroSection({ title, image, ctaText, ctaLink }: HeroSectionProps) {
  const navigate = useNavigate();
  return (
    <section className="c" data-c="HeroSection">
      <div className="img x" style={{ height: 120 }}>{image}</div>
      <div className="title">{title}</div>
      <div className="txt" style={{ width: '50%' }} />
      <Button label={ctaText} onClick={() => navigate(ctaLink)} />
    </section>
  );
}

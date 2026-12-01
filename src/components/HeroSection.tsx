import { useNavigate } from 'react-router-dom';
import Button from './Button.jsx';

export default function HeroSection({ title, image, ctaText, ctaLink }) {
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

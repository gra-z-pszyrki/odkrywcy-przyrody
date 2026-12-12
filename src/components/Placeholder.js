// Pokazuje grafikę, a dopóki jej nie ma - ramkę z podpisem.
export default function Placeholder({ grafika, podpis, className = "" }) {
  if (grafika) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={grafika} alt={podpis} className={`grafika ${className}`} />;
  }
  return <span className={`placeholder ${className}`}>{podpis}</span>;
}

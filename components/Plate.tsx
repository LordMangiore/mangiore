export default function Plate({ name }: { name: string }) {
  return <img className="plate" alt="" aria-hidden="true"
    src={`/atlas/${name}.webp`} width="600" height="420" />;
}

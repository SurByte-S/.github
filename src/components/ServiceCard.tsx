type Props = { title: string; description: string };

export default function ServiceCard({ title, description }: Props) {
  return (
    <article className="card service-card">
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}

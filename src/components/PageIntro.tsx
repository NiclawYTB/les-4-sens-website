type Props = { kicker: string; title: string; description: string };
export function PageIntro({ kicker, title, description }: Props) {
  return <section className="page-intro"><p className="eyebrow">{kicker}</p><h1>{title}</h1><p>{description}</p></section>;
}

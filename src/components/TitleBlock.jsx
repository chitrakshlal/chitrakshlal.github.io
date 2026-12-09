// Under the title on a detail page: the organisation (no label; the line keeps
// its space when empty).
export default function TitleBlock({ item }) {
  return <p className="detail__org">{item.organisation || ''}</p>
}

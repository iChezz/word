import { Newspaper } from 'lucide-react'

export function LoadingGrid() {
  return <div className="story-grid">{[1, 2, 3, 4].map((item) => <div className="skeleton-card" key={item}><i /><b /><span /><span /></div>)}</div>
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return <div className="empty-state"><Newspaper /><h2>{title}</h2><p>{text}</p></div>
}

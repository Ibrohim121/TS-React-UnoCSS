import { Card } from './components/card.tsx'

export default function App() {
  const items = [
    {
      title: 'Macchiato',
      description: 'Espresso with a dollop of foam. Bold and smooth.',
      imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200',
      badge: 'New',
      variant: 'elevated' as const,
    },
    {
      title: 'Cappuccino',
      description: 'Foamy and balanced. A café classic.',
      imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200',
      badge: 'Popular',
      variant: 'soft' as const,
    },
    {
      title: 'Americano',
      description: 'Clean and bright. Perfect for focus.',
      imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1200',
      variant: 'outline' as const,
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-700 text-gray-900 dark:text-gray-100">Menu</h1>
        <p className="text-sm text-gray-600 dark:text-gray-400">Pick your favorite.</p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => (
          <Card
            key={idx}
            title={item.title}
            description={item.description}
            imageUrl={item.imageUrl}
            badge={item.badge}
            variant={item.variant}
            clickable="link"
          />
        ))}
      </div>
    </div>
  )
}
export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center text-sm text-muted-foreground">
          <p>Company. All rights reserved {currentYear}.</p>
        </div>
      </div>
    </footer>
  )
}

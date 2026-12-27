export default function Loading() {
  return (
    <main className="pt-[4.25rem]">
      <div className="grid gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[60%_40%] lg:px-12">
        <div className="aspect-[3/4] animate-pulse bg-brand-beige" />
        <div className="space-y-5">
          <div className="h-3 w-24 animate-pulse bg-brand-beige" />
          <div className="h-14 w-4/5 animate-pulse bg-brand-beige" />
          <div className="h-5 w-24 animate-pulse bg-brand-beige" />
          <div className="h-24 animate-pulse bg-brand-beige" />
        </div>
      </div>
    </main>
  );
}

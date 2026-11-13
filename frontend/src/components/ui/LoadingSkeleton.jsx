function SkeletonBlock({ className = '' }) {
  return <span aria-hidden="true" className={'skeleton-block block bg-slate-300/50 ' + className} />;
}

function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-canvas text-ink" role="status" aria-busy="true" aria-label="กำลังโหลดข้อมูลสวน">
      <span className="sr-only">กำลังโหลดข้อมูลสวน</span>
      <aside aria-hidden="true" className="fixed inset-y-0 left-0 hidden w-[76px] border-r border-line bg-white/80 px-3 py-6 md:block xl:w-[246px] xl:px-[18px]">
        <div className="mb-10 flex justify-center gap-3 xl:mb-[54px] xl:justify-start xl:px-2.5">
          <SkeletonBlock className="size-10 rounded-[10px]" />
          <div className="hidden flex-1 space-y-2 pt-1 xl:block">
            <SkeletonBlock className="h-4 w-28 rounded" />
            <SkeletonBlock className="h-3 w-24 rounded" />
          </div>
        </div>
        <div className="grid gap-3">
          {Array.from({ length: 3 }, (_, index) => (
            <SkeletonBlock className="h-12 rounded-md" key={index} />
          ))}
        </div>
      </aside>

      <main aria-hidden="true" className="min-h-screen px-4 pb-24 md:ml-[76px] md:px-6 md:pb-8 xl:ml-[246px] xl:px-12">
        <div className="mx-auto max-w-[1420px]">
          <div className="mb-2 mt-2 flex min-h-16 items-center justify-between rounded-[26px] border border-line bg-white/95 px-4 md:hidden">
            <SkeletonBlock className="h-5 w-40 rounded" />
            <SkeletonBlock className="size-10 rounded-2xl" />
          </div>
          <div className="hidden min-h-[83px] items-center justify-between border-b border-line md:flex">
            <div className="space-y-2">
              <SkeletonBlock className="h-3 w-28 rounded" />
              <SkeletonBlock className="h-4 w-36 rounded" />
            </div>
            <SkeletonBlock className="h-10 w-36 rounded-md" />
          </div>

          <div className="py-3 sm:py-4">
            <SkeletonBlock className="mb-3 h-3 w-36 rounded" />
            <SkeletonBlock className="h-7 w-52 rounded" />
          </div>
          <div className="mb-4 grid grid-cols-2 divide-x divide-y divide-line border-y border-line bg-paper xl:mb-5 xl:grid-cols-4 xl:divide-y-0">
            {Array.from({ length: 4 }, (_, index) => (
              <div className="px-3 py-3.5 sm:min-h-[119px] sm:px-5 sm:py-[18px]" key={index}>
                <SkeletonBlock className="mb-3 h-0.5 w-5 rounded" />
                <SkeletonBlock className="h-3 w-28 max-w-full rounded" />
                <SkeletonBlock className="mt-3 h-7 w-24 max-w-full rounded" />
              </div>
            ))}
          </div>
          <section className="border-y border-line bg-paper px-3.5 py-4 sm:px-5 sm:py-5">
            <SkeletonBlock className="h-5 w-32 rounded" />
            <SkeletonBlock className="mt-1 h-3 w-52 max-w-full rounded" />
            <div className="mt-4 rounded-md border border-line/80 bg-white p-3">
              <div className="mb-4 flex justify-between">
                <SkeletonBlock className="h-8 w-8 rounded" />
                <SkeletonBlock className="h-8 w-32 rounded" />
                <SkeletonBlock className="h-8 w-8 rounded" />
              </div>
              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: 35 }, (_, index) => (
                  <SkeletonBlock className="h-9 rounded sm:h-11" key={index} />
                ))}
              </div>
            </div>
          </section>
          <section className="mt-4 border-y border-line bg-paper px-3.5 py-4 sm:px-5 sm:py-5">
            <SkeletonBlock className="mb-4 h-5 w-40 rounded" />
            {Array.from({ length: 3 }, (_, index) => (
              <div className="flex min-h-[62px] items-center justify-between border-t border-line/70" key={index}>
                <div className="space-y-2">
                  <SkeletonBlock className="h-3 w-28 rounded" />
                  <SkeletonBlock className="h-3 w-20 rounded" />
                </div>
                <SkeletonBlock className="h-4 w-20 rounded" />
              </div>
            ))}
          </section>
        </div>
      </main>
      <div aria-hidden="true" className="fixed inset-x-5 bottom-2 mx-auto h-[76px] max-w-[640px] rounded-[26px] border border-line bg-white/95 md:hidden" />
    </div>
  );
}

export { LoadingSkeleton, SkeletonBlock };

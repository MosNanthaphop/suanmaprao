export default function PageIntro({ eyebrow, title, description }) {
  const hasMainContent = title || description;
  return (
    <div className={hasMainContent ? 'min-h-[124px] py-5 sm:min-h-[138px]' : 'py-3 sm:py-4'}>
      <div className="min-w-0">
        <div className="mb-1.5 flex items-center gap-2 text-xs font-medium text-olive">
          <span className="h-px w-5 bg-olive/70" />{eyebrow}
        </div>
        {title && <h1 className="text-[30px] leading-snug font-semibold tracking-tight text-ink sm:text-[34px]">{title}</h1>}
        {description && <p className="mt-1 max-w-xl text-sm text-slate-600">{description}</p>}
      </div>
    </div>
  );
}

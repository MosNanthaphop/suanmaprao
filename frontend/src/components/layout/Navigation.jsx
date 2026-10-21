import { HiHome } from 'react-icons/hi2';
import { IoIosSettings } from 'react-icons/io';
import { TbHistoryToggle } from 'react-icons/tb';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';

const items = [
  { id: 'overview', label: 'ภาพรวม', shortLabel: 'ภาพรวม', icon: 'home' },
  { id: 'history', label: 'ประวัติการตัด', shortLabel: 'ประวัติ', icon: 'history' },
  { id: 'settings', label: 'ตั้งค่าสวน', shortLabel: 'ตั้งค่า', icon: 'settings' }
];

const widestMobileNavLabel = items.slice(0, 2).reduce((longest, item) => (
  item.shortLabel.length > longest.length ? item.shortLabel : longest
), '');

function NavIcon({ item, className }) {
  if (item.id === 'overview') return <HiHome className={className} />;
  if (item.id === 'history') return <TbHistoryToggle className={className} />;
  return <IoIosSettings className={className} />;
}

function NavIconSurface({ item, active }) {
  return (
    <span
      aria-hidden="true"
      className={'grid size-11 shrink-0 place-items-center rounded-2xl transition-colors group-hover:text-green-dark group-focus-visible:text-green-dark ' +
        (active ? 'text-green-dark' : 'text-slate-500')}
    >
      <NavIcon item={item} className="size-5" />
    </span>
  );
}

function NavItem({ item, activeView, onChange, count, mobile = false }) {
  const active = activeView === item.id;
  if (mobile) {
    return (
      <button
        aria-label={item.label}
        className={'group relative z-10 grid h-[68px] w-[88px] min-w-0 justify-self-center justify-items-center gap-0 rounded-2xl transition-colors ' +
          (active ? 'font-bold text-green-dark' : 'text-slate-500 hover:text-green-dark focus-visible:text-green-dark')}
        type="button"
        aria-current={active ? 'page' : undefined}
        onClick={() => onChange(item.id)}
      >
        <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 inline-block -translate-x-1/2 whitespace-nowrap">
          <span className="inline-block text-xs font-bold opacity-0">{widestMobileNavLabel}</span>
          <span className={'absolute -left-1 -right-1 top-0 h-1 rounded-full bg-green-strong transition-opacity ' +
            (active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100')} />
        </span>
        <NavIconSurface item={item} active={active} />
        <span className="text-xs">{item.shortLabel}</span>
      </button>
    );
  }

  return (
    <button
      className={'group relative flex min-h-12 w-full items-center justify-center gap-3 rounded-md px-0 text-left transition xl:justify-start xl:px-3 ' +
        (active ? 'bg-green/10 font-bold text-green-dark' : 'text-slate-500 hover:bg-green/5 hover:text-green-dark focus-visible:bg-green/5 focus-visible:text-green-dark')}
      type="button"
      aria-current={active ? 'page' : undefined}
      onClick={() => onChange(item.id)}
      title={item.label}
    >
      <NavIconSurface item={item} active={active} />
      <span className="hidden text-xs xl:block">{item.label}</span>
      {item.id === 'history' && (
        <span className={'hidden min-w-6 rounded-full px-1.5 py-0.5 text-center text-xs xl:ml-auto xl:inline-block ' + (active ? 'bg-green/10 text-green' : 'bg-slate-100 text-slate-500')}>
          {count}
        </span>
      )}
    </button>
  );
}

export function Sidebar({ activeView, onChange, count }) {
  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-[76px] flex-col border-r border-line bg-white/80 px-3 py-6 md:flex xl:w-[246px] xl:px-[18px]">
      <div className="mb-10 flex items-center justify-center gap-3 xl:mb-[54px] xl:justify-start xl:px-2.5">
        <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-green text-white">
          <Icon name="coconut" className="size-6" />
        </span>
        <span className="hidden min-w-0 xl:grid">
          <strong className="text-lg leading-snug tracking-tight text-ink">สวนสุรชัย</strong>
          <small className="text-xs text-slate-500">บันทึกของบ้านเรา</small>
        </span>
      </div>
      <span className="mb-2 hidden px-3 text-xs font-bold tracking-[1.2px] text-slate-500 xl:block">เมนูหลัก</span>
      <nav className="grid gap-1.5" aria-label="เมนูหลัก">
        {items.map((item) => <NavItem key={item.id} {...{ item, activeView, onChange, count }} />)}
      </nav>
      <div className="mt-auto hidden xl:block">
        <div className="flex items-center gap-2.5 border-t border-line py-3">
          <span className="size-1.5 shrink-0 rounded-full bg-green/70" />
          <span className="grid">
            <strong className="text-xs font-medium text-ink">บันทึกอัตโนมัติ</strong>
            <small className="text-xs text-slate-600">ข้อมูลของสวนนี้</small>
          </span>
        </div>
      </div>
    </aside>
  );
}

export function MobileHeader({ activeView, onChange }) {
  const settingsActive = activeView === 'settings';
  return (
    <header className="flex min-h-16 items-center justify-between rounded-[26px] border border-line bg-white/95 mt-2 mb-2 px-4 shadow-lg shadow-ink/10 backdrop-blur md:hidden">
      <strong className="text-lg font-bold tracking-tight text-green-dark">สวนมะพร้าวสุรชัย</strong>
      <button
        aria-label="ตั้งค่าสวน"
        aria-current={settingsActive ? 'page' : undefined}
        className={'group grid size-12 place-items-center rounded-2xl transition-colors ' +
          (settingsActive ? 'bg-green/10 text-green-dark' : 'text-slate-500 hover:bg-green/5 hover:text-green-dark focus-visible:bg-green/5 focus-visible:text-green-dark')}
        type="button"
        onClick={() => onChange('settings')}
      >
        <NavIconSurface item={items[2]} active={settingsActive} />
      </button>
    </header>
  );
}

export function MobileNav({ activeView, onChange, onAdd }) {
  return (
    <nav className="fixed inset-x-5 bottom-[max(8px,env(safe-area-inset-bottom))] z-40 mx-auto max-w-[640px] grid min-h-[76px] grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)] items-center rounded-[26px] border border-transparent bg-transparent px-4 py-0 md:hidden" aria-label="เมนูหลัก">
      <NavItem item={items[0]} activeView={activeView} onChange={onChange} mobile />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 rounded-[26px] border border-line bg-white/95 shadow-lg shadow-ink/10 backdrop-blur"
        style={{
          WebkitMaskImage: 'radial-gradient(circle 48px at 50% 0, transparent 40px, black 48px)',
          maskImage: 'radial-gradient(circle 48px at 50% 0, transparent 40px, black 48px)'
        }}
      />
      <button
        aria-label="บันทึกรอบตัด"
        className="relative z-20 mx-auto grid size-16 -translate-y-1/2 place-items-center rounded-full bg-green text-white shadow-md shadow-green/25 transition hover:bg-green-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
        type="button"
        onClick={onAdd}
      >
        <Icon name="plus" className="size-7 text-white" />
      </button>
      <NavItem item={items[1]} activeView={activeView} onChange={onChange} mobile />
    </nav>
  );
}

export function TopBar({ date, onAdd }) {
  return (
    <header className="hidden min-h-[70px] items-center justify-between border-b border-line md:flex sm:min-h-[83px]">
      <div className="grid gap-0.5 text-sm text-slate-600">
        <span className="text-xs text-slate-600">จัดการสวน · บ้านเรา</span>
        <span>{date}</span>
      </div>
      <Button icon="plus" onClick={onAdd} className="min-h-10 px-3 sm:px-4">
        บันทึกรอบตัด
      </Button>
    </header>
  );
}


import { useState } from 'react';
import Icon from '../components/ui/Icon.jsx';
import MetricCard from '../components/ui/MetricCard.jsx';
import PageIntro from '../components/ui/PageIntro.jsx';
import { dateFromString, formatDate, formatMoney, formatNumber, getTotal, localDateString, sortHarvests } from '../lib/formatters.js';

const monthNames = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
const weekdayNames = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'];
const weekdayLabels = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];

function getExpectedHarvestDate(latest, cycleDays) {
  if (!latest) return '';
  const lastDate = dateFromString(latest.date);
  const cycle = Math.max(1, Number(cycleDays) || 45);
  return localDateString(new Date(lastDate.getFullYear(), lastDate.getMonth(), lastDate.getDate() + cycle, 12));
}

function formatWeekday(value) {
  return new Intl.DateTimeFormat('th-TH-u-ca-buddhist', { weekday: 'long' }).format(dateFromString(value)).replace(/^วัน/, '');
}

function HarvestCalendar({ harvests, cycleDays }) {
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1, 12);
  });
  const [selectedDate, setSelectedDate] = useState('');
  const [monthPickerOpen, setMonthPickerOpen] = useState(false);
  const cycle = Math.max(1, Number(cycleDays) || 45);
  const sorted = sortHarvests(harvests);
  const latest = sorted[0];
  const expectedDate = getExpectedHarvestDate(latest, cycle);
  const harvestsByDate = harvests.reduce((groups, harvest) => {
    groups[harvest.date] = [...(groups[harvest.date] || []), harvest];
    return groups;
  }, {});
  const selectedHarvests = harvestsByDate[selectedDate] || [];
  const isExpectedDate = selectedDate === expectedDate;
  const monthStart = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1, 12);
  const firstWeekday = monthStart.getDay();
  const daysInMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 0).getDate();
  const cellCount = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
  const days = Array.from({ length: cellCount }, (_, index) => {
    const day = index - firstWeekday + 1;
    if (day < 1 || day > daysInMonth) return null;
    return localDateString(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), day, 12));
  });
  const weeks = Array.from({ length: cellCount / 7 }, (_, index) => days.slice(index * 7, (index + 1) * 7));

  function moveMonth(amount) {
    setVisibleMonth((current) => new Date(current.getFullYear(), current.getMonth() + amount, 1, 12));
    setSelectedDate('');
    setMonthPickerOpen(false);
  }

  function movePickerYear(amount) {
    setVisibleMonth((current) => new Date(current.getFullYear() + amount, current.getMonth(), 1, 12));
  }

  function selectMonth(month) {
    setVisibleMonth((current) => new Date(current.getFullYear(), month, 1, 12));
    setSelectedDate('');
    setMonthPickerOpen(false);
  }

  function toggleMonthPicker() {
    setSelectedDate('');
    setMonthPickerOpen((open) => !open);
  }

  function dayLabel(date) {
    const parts = [formatDate(date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })];
    const count = harvestsByDate[date]?.length || 0;
    if (count) parts.push('มีบันทึก ' + formatNumber(count) + ' รอบตัด');
    if (date === expectedDate) parts.push('เป็นวันคาดการณ์รอบตัดถัดไป');
    return parts.join(' ');
  }

  return (
    <section aria-labelledby="harvest-calendar-title" className="border-y border-line bg-paper px-3.5 py-4 sm:px-5 sm:py-5">
      <div className={'flex flex-col gap-4 ' + (selectedDate ? 'md:grid md:grid-cols-[minmax(0,1.2fr)_minmax(220px,.8fr)] md:gap-5 xl:gap-7' : '')}>
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <h2 className="text-base font-semibold text-ink sm:text-lg" id="harvest-calendar-title">ปฏิทินรอบตัด</h2>
              <p className="text-xs text-slate-500">วันที่บันทึกและวันที่คาดการณ์รอบถัดไป</p>
            </div>
          </div>

          <div className="mt-3 overflow-hidden rounded-md border border-line/80 bg-white">
            <div className="flex min-h-11 items-center justify-between border-b border-line/70 px-2">
              <button aria-label="เดือนก่อนหน้า" className="grid size-9 shrink-0 place-items-center rounded-md text-slate-500 hover:bg-green/10 hover:text-green focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-green" type="button" onClick={() => moveMonth(-1)}>
                <Icon name="arrow" className="size-4 rotate-180" />
              </button>
              <button
                aria-expanded={monthPickerOpen}
                aria-label={monthPickerOpen ? 'ปิดตัวเลือกเดือนและปี' : 'เลือกเดือนและปี'}
                className="flex min-h-9 min-w-0 flex-1 items-center justify-center gap-1 rounded-md px-2 text-center text-sm font-semibold text-ink hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-green sm:text-base"
                type="button"
                onClick={toggleMonthPicker}
              >
                <span aria-live="polite">
                  {monthNames[visibleMonth.getMonth()]} พ.ศ. {visibleMonth.getFullYear() + 543}
                </span>
                <svg aria-hidden="true" className={'size-3.5 shrink-0 fill-none stroke-current stroke-[1.8] text-slate-500 transition-transform ' + (monthPickerOpen ? 'rotate-180' : '')} viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></svg>
              </button>
              <button aria-label="เดือนถัดไป" className="grid size-9 shrink-0 place-items-center rounded-md text-slate-500 hover:bg-green/10 hover:text-green focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-green" type="button" onClick={() => moveMonth(1)}>
                <Icon name="arrow" className="size-4" />
              </button>
            </div>
            {monthPickerOpen ? (
              <div aria-label="เลือกเดือนและปี" className="bg-white p-3 sm:p-4" id="harvest-month-picker" role="group">
                <div className="flex items-center justify-between gap-2">
                  <button aria-label="ปีก่อนหน้า" className="grid size-9 place-items-center rounded-md text-slate-500 hover:bg-green/10 hover:text-green" type="button" onClick={() => movePickerYear(-1)}>
                    <Icon name="arrow" className="size-4 rotate-180" />
                  </button>
                  <strong className="text-sm font-semibold text-ink">พ.ศ. {visibleMonth.getFullYear() + 543}</strong>
                  <button aria-label="ปีถัดไป" className="grid size-9 place-items-center rounded-md text-slate-500 hover:bg-green/10 hover:text-green" type="button" onClick={() => movePickerYear(1)}>
                    <Icon name="arrow" className="size-4" />
                  </button>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {monthNames.map((name, month) => (
                    <button
                      aria-pressed={month === visibleMonth.getMonth()}
                      className={'min-h-10 rounded-md px-2 text-xs font-medium transition-colors ' + (month === visibleMonth.getMonth() ? 'bg-green text-white' : 'text-slate-600 hover:bg-green/10 hover:text-green-dark')}
                      key={name}
                      type="button"
                      onClick={() => selectMonth(month)}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-line/70" role="grid" aria-label={'ปฏิทินเดือน' + monthNames[visibleMonth.getMonth()] + ' พ.ศ. ' + (visibleMonth.getFullYear() + 543)}>
            <div className="harvest-calendar-week grid grid-cols-7 gap-px bg-green/15" role="row">
              {weekdayLabels.map((label, index) => (
                <div aria-label={'วัน' + weekdayNames[index]} className="grid h-8 place-items-center bg-green/15 text-xs font-medium text-green-dark sm:h-9" key={label} role="columnheader">{label}</div>
              ))}
            </div>
            {weeks.map((week, weekIndex) => (
              <div className="harvest-calendar-week grid grid-cols-7 gap-px bg-line/70" key={'week-' + weekIndex} role="row">
                {week.map((date, dayIndex) => {
                  const index = weekIndex * 7 + dayIndex;
                  if (!date) return <div aria-hidden="true" className="min-h-[58px] bg-white p-0.5 sm:min-h-[64px]" key={'blank-' + index} role="gridcell" />;
                  const dateObject = dateFromString(date);
                  const records = harvestsByDate[date] || [];
                  const hasHarvest = records.length > 0;
                  const isExpected = date === expectedDate;
                  const isSelected = date === selectedDate;
                  const numberAppearance = hasHarvest
                    ? 'bg-green text-white'
                    : isExpected
                      ? 'bg-terracotta text-white'
                      : 'text-slate-600';
                  return (
                    <div className="min-h-[58px] bg-white p-0.5 sm:min-h-[64px]" key={date} role="gridcell">
                      <button
                        aria-label={dayLabel(date)}
                        aria-pressed={isSelected}
                        className={'flex h-full min-h-[54px] w-full flex-col items-center rounded-md px-0.5 py-1 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-green hover:bg-canvas sm:min-h-[60px] ' + (isSelected ? 'bg-canvas' : '')}
                        type="button"
                        onClick={() => setSelectedDate(date)}
                      >
                        <span className={'grid size-7 place-items-center rounded-full font-medium ' + numberAppearance}>{formatNumber(dateObject.getDate())}</span>
                        <span aria-hidden="true" className="mt-1 flex h-1.5 items-center justify-center gap-1">
                          {hasHarvest && <span className="size-1.5 rounded-full bg-green" />}
                          {isExpected && <span className="size-1.5 rounded-full bg-terracotta" />}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            ))}
            </div>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-line/70 pt-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5"><span aria-hidden="true" className="size-2 rounded-full bg-green" />มีบันทึกวันตัด</span>
            {expectedDate && <span className="inline-flex items-center gap-1.5"><span aria-hidden="true" className="size-2 rounded-full bg-terracotta" />คาดการณ์รอบถัดไป</span>}
          </div>
        </div>

        {selectedDate && (
          <section aria-live="polite" aria-labelledby="selected-date-title" className="min-h-[220px] border-t border-line pt-4 md:min-h-0 md:border-t-0 md:border-l md:pl-5 md:pt-0 xl:pl-7">
            <>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-olive">รายละเอียดวันที่เลือก</p>
                  <h3 className="mt-0.5 text-base font-semibold text-ink" id="selected-date-title">{formatDate(selectedDate, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</h3>
                </div>
                {isExpectedDate && <span className="shrink-0 rounded-full bg-terracotta/10 px-2.5 py-1 text-xs font-medium text-terracotta">วันคาดการณ์</span>}
              </div>
              {selectedHarvests.length ? (
                <div className="mt-3 grid gap-2">
                  {selectedHarvests.map((harvest) => (
                    <article className="rounded-md border border-line/80 bg-white px-3 py-2.5" key={harvest.id}>
                      <div className="flex items-start justify-between gap-3">
                        <strong className="min-w-0 truncate text-sm font-semibold text-ink">{harvest.note || 'รอบตัดมะพร้าว'}</strong>
                        <strong className="shrink-0 whitespace-nowrap text-sm font-bold text-green">{formatMoney(getTotal(harvest))}</strong>
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                        <span>ผลผลิต <strong className="font-medium text-slate-700">{formatNumber(harvest.quantity)} ลูก</strong></span>
                        <span>ราคาต่อลูก <strong className="font-medium text-slate-700">{formatMoney(harvest.pricePerCoconut)}</strong></span>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="mt-4 rounded-md bg-canvas px-3 py-3 text-xs text-slate-500">ไม่มีบันทึกรอบตัดในวันที่เลือก</p>
              )}
              {isExpectedDate && (
                <div className="mt-3 rounded-md border border-terracotta/15 bg-terracotta/5 px-3 py-2.5 text-xs text-slate-600">
                  คาดการณ์จากรอบตัดล่าสุดวันที่ {latest ? formatDate(latest.date) : ''} โดยใช้รอบตัดประมาณ {formatNumber(cycle)} วัน
                </div>
              )}
            </>
          </section>
        )}
      </div>
    </section>
  );
}

function RecentList({ harvests, onShowHistory }) {
  const items = sortHarvests(harvests).slice(0, 4);
  return (
    <section className="border-y border-line bg-paper px-3.5 pt-4 pb-2 sm:px-5 sm:pt-5">
      <div className="mb-2 flex items-end justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-ink sm:text-lg">รอบตัดที่ผ่านมา</h2>
        </div>
        <button className="flex min-h-9 items-center gap-1 text-xs font-semibold text-green/75 hover:text-green" type="button" onClick={onShowHistory}>
          ดูประวัติทั้งหมด <Icon name="arrow" className="size-3.5" />
        </button>
      </div>
      {!items.length ? (
        <div className="flex min-h-[90px] items-center justify-center border-t border-line/70 text-center text-xs text-slate-500">
          บันทึกรอบตัดแรก แล้วข้อมูลล่าสุดจะแสดงตรงนี้
        </div>
      ) : items.map((harvest) => (
        <div className="grid min-h-[62px] grid-cols-[minmax(0,1.3fr)_minmax(60px,.7fr)_minmax(76px,.7fr)] items-center gap-2 border-t border-line/70 sm:grid-cols-[minmax(0,1.3fr)_minmax(100px,.8fr)_minmax(90px,.7fr)] sm:gap-4" key={harvest.id}>
          <div className="min-w-0">
            <span className="grid min-w-0">
              <strong className="truncate text-xs font-semibold text-slate-700 sm:text-sm">{formatDate(harvest.date)}</strong>
              <small className="truncate text-xs text-slate-500">{harvest.note || 'รอบตัดมะพร้าว'}</small>
            </span>
          </div>
          <span className="grid">
            <small className="text-xs text-slate-500">จำนวน</small>
            <strong className="text-xs font-semibold text-slate-600 sm:text-sm">{formatNumber(harvest.quantity)} ลูก</strong>
          </span>
          <span className="grid">
            <small className="text-xs text-slate-500">รายรับ</small>
            <strong className="whitespace-nowrap text-xs font-bold text-green sm:text-sm">{formatMoney(getTotal(harvest))}</strong>
          </span>
        </div>
      ))}
    </section>
  );
}

export default function OverviewPage({ harvests, settings, onShowHistory }) {
  const latest = sortHarvests(harvests)[0];
  const cycleDays = Number(settings.cycleDays) || 45;
  const expectedDate = getExpectedHarvestDate(latest, cycleDays);
  const latestDayHarvests = latest ? harvests.filter((harvest) => harvest.date === latest.date) : [];
  const latestDayQuantity = latestDayHarvests.reduce((sum, harvest) => sum + Number(harvest.quantity), 0);
  const latestDayIncome = latestDayHarvests.reduce((sum, harvest) => sum + getTotal(harvest), 0);

  return (
    <>
      <PageIntro
        eyebrow="ข้อมูลสวนมะพร้าว"
      />
      <div className="mb-4 grid grid-cols-2 divide-x divide-y divide-line border-y border-line bg-paper xl:mb-5 xl:grid-cols-4 xl:divide-y-0">
        <MetricCard tone="olive" label="วันที่ตัดล่าสุด" value={latest ? formatDate(latest.date, { day: 'numeric', month: 'short', year: '2-digit' }) : '—'} valueHint={latest ? formatWeekday(latest.date) : undefined} />
        <MetricCard label="ผลผลิตวันตัดล่าสุด" value={latest ? formatNumber(latestDayQuantity) : '—'} unit={latest ? 'ลูก' : undefined} />
        <MetricCard tone="income" valueClassName="text-green-strong" emphasis label="รายรับวันตัดล่าสุด" value={latest ? formatMoney(latestDayIncome) : '—'} />
        <MetricCard tone="clay" valueClassName="text-terracotta" label="คาดการณ์วันที่จะตัด" value={expectedDate ? formatDate(expectedDate, { day: 'numeric', month: 'short', year: '2-digit' }) : '—'} valueHint={expectedDate ? formatWeekday(expectedDate) : undefined} />
      </div>
      <div className="mb-4 border-y border-line bg-paper xl:mb-5">
      <RecentList harvests={harvests} onShowHistory={onShowHistory} />
      </div>
      <HarvestCalendar harvests={harvests} cycleDays={cycleDays} />
    </>
  );
}

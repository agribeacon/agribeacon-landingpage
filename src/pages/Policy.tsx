import { Link } from 'react-router-dom';
import { useSimpleLanguage } from '@/contexts/SimpleLanguageContext';
import { company, legalUi, policyPaths, type PolicyId } from '@/lib/legal';
import { policyContent } from '@/lib/policyContent.vi';

export default function Policy({ id }: { id: PolicyId }) {
  const { language } = useSimpleLanguage();
  const ui = legalUi[language];
  const { intro, sections, related, showCompany, lastUpdated } = policyContent[id];

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6" lang="vi">
      <h1 className="mb-5 text-3xl font-bold sm:text-4xl">{legalUi.vi[id]}</h1>
      {ui.languageNote && <p lang={language} className="mb-4 text-sm text-muted-foreground">{ui.languageNote}</p>}
      {lastUpdated && (
        <p className="mb-3 text-sm text-muted-foreground">
          Cập nhật lần cuối: <time dateTime={lastUpdated}>{new Intl.DateTimeFormat('vi-VN', { dateStyle: 'short', timeZone: 'UTC' }).format(new Date(lastUpdated))}</time>
        </p>
      )}
      {intro && <p className="leading-relaxed">{intro}</p>}
      {sections.map(({ heading, text, items }) => (
        <section key={heading} className="mt-7">
          <h2 className="mb-2 text-xl font-semibold">{heading}</h2>
          {text && <p className="leading-relaxed">{text}</p>}
          {items && <ul className="mt-2 list-disc space-y-1 pl-6 leading-relaxed">{items.map((item) => <li key={item}>{item}</li>)}</ul>}
        </section>
      ))}
      {showCompany && (
        <address className="mt-8 space-y-2 rounded-lg border border-border p-5 not-italic">
          <p className="font-semibold">{company.name}</p>
          <p>{company.address}</p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            {company.phones.map(({ href, label }) => <a key={href} href={href} className="underline">{label}</a>)}
            <a href={`mailto:${company.email}`} className="underline">{company.email}</a>
            <Link to="/contact" className="underline">Liên hệ</Link>
          </p>
        </address>
      )}
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
        {(id === 'pricing' || id === 'supply') && <Link to="/price" className="underline">Bảng giá</Link>}
        {related?.map((policy) => <Link key={policy} to={policyPaths[policy]} className="underline">{legalUi.vi[policy]}</Link>)}
      </div>
    </main>
  );
}

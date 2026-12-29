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
          Cập nhật lần cuối: <time dateTime={lastUpdated}>{new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' }).format(new Date(lastUpdated))}</time>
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
        <section className="mt-7">
          <h2 className="mb-2 text-xl font-semibold">Liên hệ</h2>
          <address className="space-y-2 rounded-lg border border-border p-5 not-italic">
            <p><span className="font-semibold">Đơn vị:</span> {company.name}</p>
            <p><span className="font-semibold">Địa chỉ:</span> {company.address}</p>
            <p className="flex flex-wrap gap-x-3 gap-y-1">
              <span className="font-semibold">Điện thoại:</span>
              {company.phones.map(({ href, label }) => <a key={href} href={href} className="underline">{label}</a>)}
            </p>
            <p><span className="font-semibold">Email:</span> <a href={`mailto:${company.email}`} className="underline">{company.email}</a></p>
            <p><Link to="/contact" className="underline">Gửi biểu mẫu liên hệ</Link></p>
          </address>
        </section>
      )}
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
        {(id === 'pricing' || id === 'supply') && <Link to="/price" className="underline">Bảng giá</Link>}
        {related?.map((policy) => <Link key={policy} to={policyPaths[policy]} className="underline">{legalUi.vi[policy]}</Link>)}
      </div>
    </main>
  );
}

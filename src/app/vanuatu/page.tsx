import { readCmsData } from '@/lib/cms';
import { CountryPageView } from '@/components/CountryPageView';

export default function VanuatuPage() {
  const cms = readCmsData();
  return <CountryPageView country={cms.countries.vanuatu} />;
}

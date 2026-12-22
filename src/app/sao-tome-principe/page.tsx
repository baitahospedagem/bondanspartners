import { readCmsData } from '@/lib/cms';
import { CountryPageView } from '@/components/CountryPageView';

export default function SaoTomePage() {
  const cms = readCmsData();
  return <CountryPageView country={cms.countries['sao-tome-principe']} />;
}

import { readCmsData } from '@/lib/cms';
import { HomeClient } from '@/components/HomeClient';

export default function HomePage() {
  const cms = readCmsData();
  return <HomeClient cms={cms} />;
}

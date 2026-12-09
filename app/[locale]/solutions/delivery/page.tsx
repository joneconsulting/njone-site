import { useStaticLocale, type LocalePageProps } from "@/lib/static-locale";
import ProductPage from "../../../../components/ProductPage";

export default function Page({ params }: LocalePageProps) {
  useStaticLocale(params);
  return <ProductPage product="delivery" />;
}

import Hero from "../components/Hero.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import Loading from "../components/Loading.jsx";
import ErrorState from "../components/ErrorState.jsx";

export default function Home({ loading, error, onRetry, onShopNow, ...gridProps }) {
  if (loading) return <Loading />;
  if (error) return <ErrorState onRetry={onRetry} />;

  return (
    <>
      <Hero onShopNow={onShopNow} />
      <ProductGrid {...gridProps} />
    </>
  );
}

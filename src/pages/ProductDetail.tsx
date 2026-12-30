import { useParams, Link } from "react-router-dom";
import Layout from "../components/Layout";
import { products } from "../data/products";
import { Helmet } from "react-helmet-async";

const ProductDetail = () => {
  const { category, productSlug } = useParams();

  const categoryProducts =
    products[category as keyof typeof products] || [];

  const product = categoryProducts.find(
    (p) => p.slug === productSlug
  );

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto py-20">
          Product not found
        </div>
      </Layout>
    );
  }

  const canonicalUrl = `https://balsven.com/products/${category}/${product.slug}`;
  const hasSpecifications = Boolean(product.composition?.trim());
  const hasDescription = Boolean(product.seoDescription?.trim());

  return (
    <>
      <Helmet>
        <title>{product.seoTitle} | Balsven Health Care</title>
        {hasDescription && (
          <meta name="description" content={product.seoDescription} />
        )}
        <meta name="keywords" content={product.keywords} />
        <meta property="og:title" content={product.seoTitle} />
        {hasDescription && (
          <meta property="og:description" content={product.seoDescription} />
        )}
        <meta property="og:image" content={`https://balsven.com${product.image}`} />
        <meta property="og:url" content={canonicalUrl} />
        <link rel="canonical" href={canonicalUrl} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            ...(hasDescription ? { description: product.seoDescription } : {}),
            image: `https://balsven.com${product.image}`,
            brand: {
              "@type": "Brand",
              name: "Balsven Health Care",
            },
          })}
        </script>
      </Helmet>

      <Layout>
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full rounded-2xl object-contain"
                />
              </div>

              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  {product.name}
                </h1>

                {hasSpecifications && (
                  <p className="text-lg text-muted-foreground mb-6">
                    {product.composition}
                  </p>
                )}

                {hasDescription && (
                  <p className="leading-relaxed">
                    {product.seoDescription}
                  </p>
                )}

                <Link
                  to="/contact"
                  className="inline-block mt-8 px-6 py-3 bg-primary text-primary-foreground rounded-lg"
                >
                  Enquire Now
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default ProductDetail;

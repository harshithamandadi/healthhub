import { useParams } from "react-router-dom";
import Layout from "../components/Layout";
import { products } from "../data/products";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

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
  <script type="application/ld+json"></script>

  return (

    <>
    <Helmet>
      <title>{product.seoTitle} | Balsven Health Care</title>

      <meta property="og:title" content={product.seoTitle} />

      <meta
        property="og:description"
        content={product.seoDescription}
      />

      <meta property="og:image" content={product.image} />

      <meta
        property="og:url"
        content={`https://balsven.com/products/${category}/${product.slug}`}
      />

      <meta
        name="description"
        content={product.seoDescription}
      />

      <meta
        name="keywords"
        content={product.keywords}
      />

      <meta
        property="og:image"
        content={`https://balsven.com${product.image}`}
      />

      <link
        rel="canonical"
        href={`https://balsven.com/products/${category}/${product.slug}`}
      />

       {/* Product Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.seoDescription,
          image: `https://balsven.com${product.image}`,
          brand: {
            "@type": "Brand",
            name: "Balsven Health Care"
          }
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
                className="w-full rounded-2xl"
              />
            </div>

            <div>
              <h1 className="text-5xl font-bold mb-4">
                {product.name}
              </h1>

              <p className="text-lg text-muted-foreground mb-6">
                {product.composition}
              </p>

              <p className="leading-relaxed">
                {product.seoDescription}
              </p>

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
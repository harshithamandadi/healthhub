import { Link, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import { products } from "../data/products";
import { Helmet } from "react-helmet-async";

const CategoryPage = () => {
  const { category } = useParams();

  const categoryProducts =
  products[category as keyof typeof products] || [];

   
  return (

    <>
    <Helmet>
        <title>{`${category?.replace(/-/g, " ")} Products | Balsven Health Care`}</title>
      <meta
        name="description"
        content={`Explore Balsven's ${category?.replace(
          /-/g,
          " "
        )} pharmaceutical products and formulations.`}
      />

      <link
        rel="canonical"
        href={`https://balsven.com/products/${category}`}
      />
    </Helmet>
    

    <Layout>
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <h1 className="text-4xl font-bold mb-4 capitalize">
            {category?.replace(/-/g, " ")}
          </h1>

          <p className="text-muted-foreground mb-10">
            Explore our pharmaceutical product portfolio.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryProducts.map((product) => (
              <Link
                key={product.slug}
                to={`/products/${category}/${product.slug}`}
              >
                <div
                  className="p-6 rounded-2xl bg-card h-full hover:-translate-y-1 transition-all"
                  style={{ boxShadow: "var(--card-shadow)" }}
                >
                <div
                    className="p-6 rounded-2xl bg-card h-full hover:-translate-y-1 transition-all"
                    style={{ boxShadow: "var(--card-shadow)" }}
                    >
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 object-contain rounded-xl mb-4"
                    />

                    <h3 className="text-xl font-semibold mb-2">
                        {product.name}
                    </h3>

                    <p className="text-sm text-muted-foreground">
                        {product.composition}
                    </p>
                </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
    </>
  );
};

export default CategoryPage;
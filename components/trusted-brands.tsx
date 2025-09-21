export function TrustedBrands() {
  const brands = [
    { name: "Amazon", logo: "/amazon-logo.png" },
    { name: "Shopify", logo: "/shopify-logo.png" },
    { name: "Walmart", logo: "/generic-retail-logo.png" },
    { name: "Target", logo: "/target-logo.png" },
    { name: "eBay", logo: "/ebay-logo.jpg" },
    { name: "Alibaba", logo: "/generic-ecommerce-logo.png" },
  ]

  return (
    <section className="py-16 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
            Trusted by leading ecommerce brands
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center opacity-60">
          {brands.map((brand) => (
            <div key={brand.name} className="flex justify-center">
              <img
                src={brand.logo || "/placeholder.svg"}
                alt={`${brand.name} logo`}
                className="h-8 w-auto grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

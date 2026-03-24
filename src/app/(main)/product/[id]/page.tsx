export default function ProductDetailsPage({ params }: { params: { id: string } }) {
  return <div>Product Details: {params.id}</div>;
}

import type { Metadata } from "next";
import { WishlistView } from "@/components/shop/WishlistView";
import { PageTitle } from "@/components/shop/PageTitle";

export const metadata: Metadata = { title: "Saved items" };

export default function WishlistPage() {
  return (
    <>
      <PageTitle eyebrow="Your list" title="Saved" description="Pieces you've saved on this device. Drops sell through fast — saved items are not reserved." />
      <WishlistView />
    </>
  );
}
